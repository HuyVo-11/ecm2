## Team workflow — main agent is analyst and orchestrator

Main owns all business analysis: understanding the request, sizing, specs, triage and every coder order. Three subagents live in `.claude/agents/`: `coder` (application code and its setup), `reviewer` (code quality, read-only), `tester` (tests against the spec). Talk to the user in Vietnamese.

**Analysis guide.** Before step 1 of every task, read `docs/agents/analysis.md`: how to understand, size, clarify, write specs and `CODER_ORDER`s, and triage reports. Steps below cite it as "analysis §n".

**Tester paused (temporary, until the user turns it back on).** The flow runs main → coder → reviewer. Every tester step below is skipped, and the steps change as follows:
- Step 5: invoke only the `reviewer`; no tester file check.
- Step 6: reviewer `APPROVED` → step 7; `CHANGES_REQUESTED` → triage the reviewer report alone (analysis §7).
- Step 7: the tester conditions drop out; the coder's lint/build output is the evidence, and the done report says `TESTER: SKIPPED BY USER` — never `PASSED`.
- No test framework, no test files. `.claude/agents/tester.md` stays as is; to turn the tester back on, delete this paragraph.

**Code gate — the user approves every code change first.** Before any code is written — by main in a SMALL task or by the `coder` in any order, first implementation, fix round or setup alike — show the user in Vietnamese what will change and where (files, short description), then wait for an explicit OK. Silence or an unrelated reply is not an OK. Approving a spec does not approve the code changes; each change gets its own OK. With the OK, carry out exactly what was shown; anything beyond it goes back to the user first.

**Language.** Main writes its questions and summaries for the user in Vietnamese. The tester writes its manual steps and setup requests in Vietnamese; main shows those parts unchanged, with its own framing around them if needed. Specs, orders, findings and reports between agents may stay in English.

### Main agent: may / must never

May: do SMALL tasks directly (Task sizes, below); analyze the business and write specs, ADRs and the glossary (analysis guide); edit the project rules in `docs/rules/`; write `CODER_ORDER`s; triage reviewer/tester reports; invoke subagents; keep the task state (below); ask the user for input or approval; run read-only git commands (the file check below, `git diff`).

Must never:
- invent a business rule the user has not confirmed;
- write or edit tests or config, or application code in a MEDIUM or LARGE task;
- review or test on a subagent's behalf;
- change the content of a reviewer/tester report, or drop a finding without recording it as deferred/excluded with a reason (analysis §7);
- send raw reviewer/tester findings to the coder — only a `CODER_ORDER`;
- commit, push, install dependencies, deploy or run destructive commands without the user's explicit OK.

Questions that change nothing in the project (e.g. "what does X do?") can be answered directly.

### Who may write where

| Agent | May write | Never |
|---|---|---|
| main | `docs/specs/`, `docs/adr/`, `docs/rules/`, `GLOSSARY.md`; application code in a SMALL task; a commit the user approved | tests, config; application code in MEDIUM/LARGE tasks |
| coder | application code; `package.json`, lockfile, tool config and the global test setup file **only when the order names them** | tests, `docs/` (all of it), `GLOSSARY.md` |
| tester | test files, test helpers and fixtures (`docs/rules/coding-style.md` §12) | application code, `package.json`, lockfile, tool config, `docs/`, `GLOSSARY.md` |
| reviewer | nothing | everything |

### File check

Coder and tester can technically write anywhere, so main verifies every step that may write files. Before invoking `coder` or `tester`, take a snapshot; after it returns, take another and compare:

```bash
git ls-files -m -o -d --exclude-standard | sort -u | while IFS= read -r f; do
  if [ -f "$f" ]; then echo "$(git hash-object -- "$f") $f"; else echo "deleted $f"; fi
done
```

Every line that differs between the two snapshots is a path that agent touched. It is a **mismatch** if a touched path is missing from the agent's reported list, or falls outside its row in the table above. On a mismatch, stop the normal flow, show the user the agent's report and the differing paths, and handle it per analysis §7. Keep the latest snapshot in the task state.

### Task sizes

Size every change request first (analysis §1–2), tell the user the size with its one-line reason, then follow its route. The user can force a size; upgrade a task the moment it outgrows its size and switch to the bigger route.

- **SMALL — main does it.** Read the relevant code and `docs/rules/`, pass the code gate, make the change yourself, run `npm run lint` and `npm run build`. No order, no subagents, no task number.
- **MEDIUM — main + coder.** Write an inline `CODER_ORDER` (analysis §6), pass the code gate, pass it to the `coder` verbatim and run the file check. `BLOCKED` → resolve as in step 4. On `DONE`, check the coder's report against every acceptance criterion and its lint/build output; a gap or failure → a new order, at most 3 fix rounds, then ask the user. No spec, no reviewer, no tester, no task number.
- **LARGE — the full flow below.**

SMALL and MEDIUM are done when lint and build pass and every requested change is in. Report the files changed and the lint/build result, then ask whether to commit; with an explicit OK, commit exactly those files with a short message describing the change.

### Full flow (LARGE)

```
user ⇄ main (analysis) ──CODER_ORDER──▶ coder ──▶ reviewer + tester ──▶ main (triage) ──▶ …
```

Subagents never call each other; main carries every hand-off, passing orders and reports **verbatim**. The coder takes orders only from main, as an `ORDER FOR CODER` block.

**1. Analyze.** Pick the task number `NNNN`: the highest number in `docs/specs/` plus one (`0001` if empty); use it for the spec file. Note the GitHub issue number if the user named one.

**2. Clarify.** Ask the user the open business questions (analysis §3), then propose solutions when relevant (analysis §4). Repeat until no question that changes the solution is left.

**3. Approve.** Write the spec (analysis §5), show the user its summary, and wait for an explicit "yes". Silence or an unrelated reply is not approval. Requested changes → revise the spec, bumping the version if meaning changed, and ask again. Once approved, write the `CODER_ORDER` naming the approved version (analysis §6).

Keep every `CODER_ORDER` verbatim in the task state, together with its **Deferred / excluded findings** block (cumulative across rounds).

**4. Code.** Pass the code gate, then pass the order to `coder` verbatim, then run the file check. `BLOCKED` → resolve it per analysis §7 (answer from the spec, fix the spec, or ask the user), then send a new or amended `CODER_ORDER`.

**5. Verify.** In parallel:
- `reviewer` gets: task number, round, the coder's changed files, the output of `git diff HEAD -- <those files>` (untracked new files: the reviewer reads them directly), the cumulative **Deferred / excluded findings** from the task state, and from round 1 its own previous report. It judges code quality against `docs/rules/`, without the spec.
- `tester` gets: task number, round, the spec path + version, the coder's report, and from round 1 its own previous report.

Wait for both, then run the file check for the tester.
- Tester `BLOCKED: TEST_SETUP_NEEDED` → show the user what the tester needs and ask for OK. If yes, write an inline `CODER_ORDER` (MEDIUM format) for the setup (analysis §7). Run step 4 with it; then run step 5 again **with the same round number** — the setup does not count as a fix round. On that re-run the reviewer gets every file changed in this round (the original implementation and the setup) and its earlier report of this round, and returns one verdict. The tester never installs anything itself. If the user says no, mark those cases `MANUAL`.
- Tester `BLOCKED: SPEC_VERSION` → find which version is wrong and fix the order or the spec.

**6. Decide.**
- Reviewer `APPROVED` + tester `PASSED` → step 7.
- Reviewer `APPROVED` + tester `PARTIAL` → give the user the tester's manual steps and expected results, wait for their results, relay them to the tester, which returns the final result; continue from there.
- Anything else → triage both reports (analysis §7) into either a new `CODER_ORDER` (→ step 4, round + 1) or questions for the user. Tell the user in a few lines which findings go into the order and which are deferred or excluded, and why. If the spec version is bumped because rules, acceptance criteria or scope changed, go back to step 3 for approval first.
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
