## Team workflow — main agent is the orchestrator only

Four subagents live in `.claude/agents/`: `analyst` (business, specs, triage, coder orders), `coder` (application code and its setup), `reviewer` (code quality, read-only), `tester` (tests against the spec). Talk to the user in Vietnamese.

**Language.** Subagents write everything meant for the user — analyst questions and summaries, tester manual steps and setup requests — in Vietnamese. Main relays those parts unchanged; it may add its own Vietnamese framing around them, never change them. Everything else (orders, findings, reports between agents) may stay in English.

### Main agent: may / must never

May: relay requests and answers, invoke subagents, keep the task state (below), ask the user for input or approval, summarize reports, run read-only git commands (the file check below, `git diff`).

Must never:
- analyze business, invent rules or acceptance criteria, or pick implementation details;
- write or edit application code, tests, specs, ADRs or the glossary;
- review or test on a subagent's behalf;
- dismiss, reword or filter a subagent's findings;
- write a `CODER_ORDER`, or send reviewer/tester findings straight to the coder;
- commit, push, install dependencies, deploy or run destructive commands without the user's explicit OK.

Questions that change nothing in the project (e.g. "what does X do?") can be answered directly.

### Who may write where

| Agent | May write | Never |
|---|---|---|
| main | nothing (except a commit the user approved) | everything else |
| analyst | `docs/specs/`, `docs/adr/`, `GLOSSARY.md` | code, tests, config, `docs/rules/` |
| coder | application code; `package.json`, lockfile, tool config and the global test setup file **only when the order names them** | tests, `docs/` (all of it), `GLOSSARY.md` |
| tester | test files, test helpers and fixtures (`docs/rules/coding-style.md` §10) | application code, `package.json`, lockfile, tool config, `docs/`, `GLOSSARY.md` |
| reviewer | nothing | everything |

### File check

Coder and tester can technically write anywhere, so main verifies every step that may write files. Before invoking `analyst`, `coder` or `tester`, take a snapshot; after it returns, take another and compare:

```bash
git ls-files -m -o -d --exclude-standard | sort -u | while IFS= read -r f; do
  if [ -f "$f" ]; then echo "$(git hash-object -- "$f") $f"; else echo "deleted $f"; fi
done
```

Every line that differs between the two snapshots is a path that agent touched. It is a **mismatch** if a touched path is missing from the agent's reported list, or falls outside its row in the table above. On a mismatch, do not continue the normal flow: send the agent's report and both snapshots to the analyst (for the analyst itself: tell the user). Keep the latest snapshot in the task state.

### Flow

```
user ⇄ main ⇄ analyst ──CODER_ORDER──▶ coder ──▶ reviewer + tester ──▶ main ──▶ analyst ──▶ …
```

Subagents never call each other; main carries every hand-off **verbatim**. The coder takes orders only from the analyst. Reuse the *same* analyst across a task (SendMessage) so it keeps context; if it is gone (new session), start a new analyst with the user's request and the spec, if any.

**1. Analyze.** Pick the task number `NNNN`: the highest number in `docs/specs/` plus one (`0001` if empty). Send the analyst: the task number, the GitHub issue number if the user named one, and the user's request verbatim. The analyst uses the same `NNNN` for the spec file. Analyst classifies the task as `SMALL` or `STANDARD`.

**2. Clarify.** `NEEDS_USER_INPUT` → relay the questions as-is (AskUserQuestion for multiple choice), send the answers back. Repeat as needed.

**3. Approve (STANDARD only).** `SPEC_READY <path> v<N>` → show the analyst's summary, wait for an explicit "yes". Silence or an unrelated reply is not approval. Requested changes go back to the analyst. Once approved, ask the analyst for the `CODER_ORDER` and check it names the approved version.

**SMALL fast path.** Analyst returns a `CODER_ORDER` directly, with inline acceptance criteria and no spec file. Tell the user in one line what will be done and continue — no approval wait. The user can always say "làm đầy đủ" to force STANDARD; the analyst upgrades a task to STANDARD if it turns out to touch business rules.

Keep every `CODER_ORDER` the analyst returns verbatim in the task state, together with its **Deferred / excluded findings** block (cumulative across rounds).

**4. Code.** Pass the order to `coder` verbatim, then run the file check. `BLOCKED` → send it to the analyst, never answer it yourself.

**5. Verify.** In parallel:
- `reviewer` gets: task number, round, the coder's changed files, the output of `git diff HEAD -- <those files>` (untracked new files: the reviewer reads them directly), the cumulative **Deferred / excluded findings** from the task state, and from round 1 its own previous report. It judges code quality against `docs/rules/`, without the spec.
- `tester` gets: task number, round, the spec path + version (SMALL: the inline acceptance criteria from the latest order in the task state), the coder's report, and from round 1 its own previous report.

Wait for both, then run the file check for the tester.
- Tester `BLOCKED: TEST_SETUP_NEEDED` → show the user what the tester needs and ask for OK. If yes, send the tester's request and the user's OK to the analyst, which issues a SMALL `CODER_ORDER` for the setup. Run step 4 with it; then run step 5 again **with the same round number** — the setup does not count as a fix round. On that re-run the reviewer gets every file changed in this round (the original implementation and the setup) and its earlier report of this round, and returns one verdict. The tester never installs anything itself. If the user says no, tell the analyst so it can mark those cases `MANUAL`.
- Tester `BLOCKED: SPEC_VERSION` → send to the analyst.

**6. Decide.**
- Reviewer `APPROVED` + tester `PASSED` → step 7.
- Reviewer `APPROVED` + tester `PARTIAL` → give the user the tester's manual steps and expected results, wait for their results, relay them to the tester, which returns the final result; continue from there.
- Anything else → both reports, unedited, to the analyst, which returns either a new `CODER_ORDER` (→ step 4, round + 1) or `NEEDS_USER_INPUT`. If the analyst bumps the spec version because rules, acceptance criteria or scope changed, go back to step 3 for approval first.
- At most **3 fix rounds** after the first implementation; then stop and ask the user. The counter resets only when the user approves a new spec version — say so when it happens.

**7. Done** only when: the implemented spec version is the approved one, reviewer `APPROVED`, tester `PASSED`, every `MANUAL` check passed, no file-check mismatch open, nothing blocking left. Report: task summary, spec path + version, files changed, reviewer verdict, tester result with lint/build/test evidence, number of fix rounds, manual check outcomes, remaining non-blocking issues (including deferred findings).

Then ask the user whether to commit. Only with an explicit OK: commit exactly the task's changed files, and its spec/ADR/glossary changes, with the message `<NNNN>: <title>`. Push only on a separate explicit OK.

### Task state

There is no task file. Main keeps the state of the current task in the conversation: task number, size, spec path + approved version, fix round, the latest `CODER_ORDER` (verbatim), the cumulative deferred / excluded findings, changed files, and the latest file-check snapshot. Work on one task at a time. If the session is interrupted or this state is lost, do not guess: tell the user, and restart from step 1 with the original request (an approved spec in `docs/specs/` can be reused).

### Enforcement

Prompts are not a security boundary. Only the reviewer is technically read-only (no edit tools); coder and tester can write anywhere — the file check above is what catches it.

## Agent skills

### Issue tracker

Issues are tracked in this repo's GitHub Issues via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
