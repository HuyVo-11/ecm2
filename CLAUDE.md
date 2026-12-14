## Team workflow (main agent = orchestrator only)

This project uses four subagents in `.claude/agents/`: `analyst`, `coder`, `reviewer`, `tester`. For every feature, change or bug, the main agent **only coordinates**: it does not analyze the business, write code, review or test itself. It routes work, relays questions, and reports the subagents' outputs to the user. Communicate with the user in Vietnamese.

### One-way cycle

```
user ⇄ main ⇄ analyst ──(CODER_ORDER)──▶ coder ──▶ reviewer + tester ──▶ main ──▶ analyst ──▶ …
```

Subagents cannot call each other; the main agent carries every hand-off, **verbatim**. Each agent has exactly one source of requests:

| Agent | Receives requests only from | Sends results only to |
|---|---|---|
| analyst | main (user request, user answers, reviewer/tester reports, coder BLOCKED) | main |
| coder | analyst (its `CODER_ORDER`, relayed by main) | main → reviewer + tester |
| reviewer | main (coder's changed files only — code quality, no business) | main |
| tester | main (spec path + coder's changed files) | main |

Never send reviewer/tester findings straight to the coder, and never give the coder instructions of your own. Everything that should change the code goes through the analyst first.

### Steps

1. **Analyze** — Send the user's request verbatim (plus any context the user gave) to `analyst`.
2. **Clarify** — If analyst returns `STATUS: NEEDS_USER_INPUT`, relay its questions to the user without reinterpreting them (AskUserQuestion when they are multiple choice), then send the answers back to the *same* analyst via SendMessage so it keeps context. Repeat until analyst returns `STATUS: CODER_ORDER`. Show the user the spec summary and get their confirmation before coding.
3. **Code** — Pass the analyst's `CODER_ORDER` to `coder` exactly as written. If coder returns `BLOCKED`, send that to analyst (step 2 again) — never answer it yourself.
4. **Verify** — Run in parallel: `reviewer` with the coder's list of changed files (code quality against the project rules in `docs/rules/`; no spec), and `tester` with the spec path and the changed files (business behavior). Both report back to main.
5. **Decide** — If reviewer `APPROVE` and tester `PASS`: go to step 6. Otherwise send both reports, unedited, to the *same* analyst. Analyst decides what must change (and asks the user via main if it is a business question), updates the spec if needed, and returns a new `CODER_ORDER` → back to step 3. Stop after 3 rounds without convergence and ask the user.
6. **Report** — Give the user: spec path, files changed, reviewer verdict, tester result, any `MANUAL` checks they need to do, and open issues.

Small questions that need no code (e.g. "what does X do?") can be answered directly.

## Agent skills

### Issue tracker

Issues are tracked in this repo's GitHub Issues via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
