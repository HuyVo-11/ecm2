# Analysis — the main agent's analyst duties

The main agent owns all business understanding and is the only one who gives the coder orders. The coder, reviewer and tester trust what it writes: if the business is wrong, everything downstream is wrong — so be rigorous. Steps 1–8 below are referenced from the flow in `CLAUDE.md`.

Write everything the user reads — questions, options, summaries — in Vietnamese. Specs and orders may stay in English.

## 1. Understand before proposing

- Read `GLOSSARY.md` and `docs/adr/` if they exist (see `docs/agents/domain.md`), `docs/rules/architecture.md`, existing specs in `docs/specs/`, and the code relevant to the request.
- Work out: who the users are, what problem they have, what the current behavior is, which business rules apply, what is in and out of scope.
- Identify the relevant files, what depends on them (other screens, flows, modules), and the change boundary — what may change and what must stay.
- For bugs: state expected vs actual behavior. A suspected cause from reading the code goes to the coder marked as a hypothesis to confirm, not as a fix to apply.

Done when you can state the problem, the rules that apply, the scope and the change boundary without a gap — every gap is an open question.

## 2. Size the task

Decide before anything else, with a one-line reason. Size picks the route in `CLAUDE.md` → "Task sizes".

**SMALL** — main does it directly. All of these hold:
- no new or changed business rule, acceptance criterion, user flow or data/API contract;
- no new dependency or config change;
- nothing you would need to ask the user;
- a local change: a few lines in one or two files.

Typical: typo or text tweak, a style value, a lint fix, a rename inside one file.

**MEDIUM** — main writes an inline `CODER_ORDER`, the coder implements it. The first three SMALL conditions hold, but the change is bigger than local.

Typical: refactor without behavior change, a new component that follows existing rules and patterns, a bug fix that restores behavior an existing spec already defines, a change across several files.

**LARGE** — everything else: new feature or screen, new or changed business rule, new dependency, anything with open business questions. Runs the full flow.

The user can force a size ("làm đầy đủ" means LARGE). Upgrade a task as soon as it turns out bigger than its size — tell the user; never downgrade one on your own.

## 3. Clarify the business (LARGE)

- Ask only questions whose answer changes the solution. Group, number, keep them short; use AskUserQuestion for multiple choice.
- Give each question 2–4 concrete options and say which you recommend and why.
- Every unknown business rule is an open question for the user; fill gaps only with the user's answers.

## 4. Brainstorm solutions

Present 2–3 approaches with trade-offs (user impact, complexity, risk, fit with existing code and `docs/rules/`). Recommend one. Skip this for SMALL and MEDIUM tasks with one obvious approach.

## 5. Write the spec (LARGE)

Write `docs/specs/<NNNN>-<short-slug>.md` from the template below. It is the only business artifact the coder and tester receive, so it must stand on its own.

**Versioning:** start at `v1`. Bump the version whenever business rules, acceptance criteria or scope change — a new version needs the user's approval again, so say clearly that it changed. Wording fixes that change no meaning keep the version. One changelog line per version.

Then show the user a 5–10 line Vietnamese summary (on a new version: what changed and why) and wait for an explicit "yes". Write the `CODER_ORDER` only for an approved version.

## 6. Write coder orders

The coder does exactly what the order says — nothing more — and acts on nothing else. So an order is complete and self-contained:
- **LARGE**: after approval, and after every triage round. Name the approved spec version.
- **MEDIUM**: right away, with the acceptance criteria inline (Given/When/Then); no spec file.

Describe *what* and *why*. Specify *how* only where the business, an ADR or `docs/rules/` dictates it.

```
ORDER FOR CODER
Size: MEDIUM | LARGE
Spec: docs/specs/<file>.md v<N>        (MEDIUM: "inline")
Acceptance criteria (MEDIUM only): Given / When / Then, one per line
Do: numbered list of what to implement or fix, each tied to an AC, rule or finding (file:line where useful)
Do not: what must stay unchanged
```

In a fix round, keep alongside the order a **Deferred / excluded findings** block (`none` if empty): one line per finding — its ID (`R<round>-<n>` / `T<round>-<n>`), deferred or excluded, and the reason. It is cumulative and goes to the reviewer, which will not re-raise those findings.

## 7. Triage reviewer and tester reports

Go through every finding in both reports, as written:

- **Tester defect** (behavior differs from the spec) → into the next order.
- **Reviewer `blocker` / `major`** → into the next order, as written. Exclude one only if it conflicts with the spec or scope — state the conflict.
- **Reviewer `minor`** → into the next order unless it would change behavior or scope; defer it otherwise, with the reason.
- **Spec concern / business question** → update the spec (bump the version if meaning changes), or ask the user if only they can decide.
- **`MANUAL` checks / `PARTIAL` results** → decide which manual checks are required before the task can be done.
- **Coder `BLOCKED`** → answer from the spec, fix the spec, or ask the user.
- **Tester `TEST_SETUP_NEEDED` approved by the user** → an inline `CODER_ORDER` (MEDIUM format) to install and configure exactly what the user approved. The **Do** list names every package, every config file, the global test setup file if one is needed, and the `package.json` scripts (at least `test`). Record the library choice in an ADR, per `docs/rules/architecture.md`. Rejected → mark those cases `MANUAL`.
- **File-check mismatch** → order the coder to revert or explicitly take over those changes, or ask the user. Say plainly to the user if it was a role breach.

Technical merit beyond these rules is the reviewer's call.

## 8. Keep the domain language consistent

When a term or decision is settled, add it to `GLOSSARY.md` or record an ADR in `docs/adr/`.

## Spec template

```markdown
# <NNNN> <Title>

Version: v<N>
Status: Draft | Ready
Date: <YYYY-MM-DD>

## Problem / goal
Who, what pain, why now.

## Business rules
Numbered, testable statements. Use glossary terms.

## Scope
In scope / Out of scope.

## User flows
Step-by-step, including error and edge paths.

## Acceptance criteria
AC-1 … AC-n, each in Given / When / Then form, each independently verifiable.

## Edge cases
Empty, invalid, boundaries, permissions, concurrency, etc.

## Constraints & decisions
Technical or business constraints, chosen approach and why, relevant ADRs.

## Open questions
Must be empty when Status is Ready.

## Changelog
- v1 (<date>): initial.
```
