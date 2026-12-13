---
name: agents-assemble
description: Plans and runs a small team of AI agents for one task (an agent team-up). Writes a contract, picks roles by fit, draws the team as a Mermaid diagram, briefs a builder and a separate reviewer, and returns the result with per-check evidence. Use when a task benefits from delegation, independent review, or several agents working in parallel. Don't use for a small task one agent can finish and check alone.
metadata:
  internal: true
---

# Run a small, checked team of agents

Turn one task into a small team that produces a checked result: a contract, the
fewest roles that fit, a diagram of who hands what to whom, real sub-agents, and
an independent reviewer who accepts the exact final version. The user should be
able to see who did what and why the result passed.

Skip the team when one agent can do the work and verify it. Extra agents add
cost and handoff loss, and they do not remove dependencies.

Words used here:

- **Sub-agent:** a separate AI session with its own instructions, started by you.
- **Coordinator:** you, the agent running this skill. You plan, brief, and judge; you do not review your own team's work.
- **Artifact:** the thing being made (a file, page, report, or code change).
- **Tool:** the app you are running in, such as Claude Code, Codex, or Antigravity.

## 1. Write the contract

Before starting anyone, state:

- **Goal:** the outcome that will be true when this is done, and the smallest change that gets there.
- **Checks:** the acceptance checks needed to cover the goal, each with a clear pass condition. Keep every requirement the user stated, however many there are, and do not add filler checks to reach a count. A check passes on evidence tied to the exact candidate: something read in the artifact, or a reproducible observation such as a command, test run, or reproduction with its output. A claim about runtime behavior needs a run, or it is reported as unverified.
- **Inputs:** the original material (the user's words, files, links), not a summary of it.
- **Allowed effects:** which files or places each role may write, and actions nobody may take without the user (publish, deploy, delete, spend, send).
- **Stop rule:** when to finish, and when to stop and bring the user one decision.

If a check cannot be written yet, the task is not ready to delegate. Ask one question about that criterion. Do not drop it or narrow the goal without the user's agreement.

## 2. Check capacity, then pick roles

- Read current usage or limits for each tool or account you plan to use, where your tool shows them. Unknown usage is not spare capacity: required roles still run, but skip optional extra seats.
- Use any model or role the user named. Otherwise pick by task fit and the tools each seat actually has (a reviewer of a web page needs a browser; a researcher needs web access).
- Default team: one **builder** and one **reviewer**. Add a researcher or a second builder only for work that is truly independent.
- One writer per artifact. Reviewers are read-only, so two agents never edit the same file at once.
- A fresh context on the same model is a valid independent review. A different provider adds a different perspective; say which you used.

## 3. Draw the team first

Show the plan as a Mermaid flowchart (Mermaid is a plain-text diagram format that many chat apps and Markdown viewers draw as boxes and arrows) before any agent starts, so the user can see the roles and catch a wrong plan cheaply. Include the user, you as coordinator, each agent, and what each hands to the next. Continue without waiting unless the user asked to approve the plan.

```mermaid
flowchart LR
    U["User: goal and checks"] --> C["Coordinator"]
    C -->|contract| B["Builder: writes artifact v1"]
    B -->|exact artifact| R["Reviewer: PASS, FAIL, or UNVERIFIED per check"]
    R -->|ACCEPT or REVISE| C
```

The diagram is a plan. It does not show that anything ran.

## 4. Brief each agent

Start each agent with your tool's sub-agent feature: in Antigravity the
`invoke_subagent` tool, in Claude Code the Agent tool, in Codex ask it to spawn
a sub-agent. Other tools: use whatever starts a separate agent session. If none
is available, say so and stop: roles written in one conversation are
role-play, not independent agents, so they are not an independent review.

Each brief stands alone, because the agent cannot see this conversation:

```text
Role: <builder | reviewer | researcher>
Goal: <outcome> Smallest change that meets it: <...>
Inputs: <original files, links, user's words>
You may write: <paths or "nothing">  Do not: <actions>
Done means: <the acceptance checks>
Return: <format>  If blocked, report what blocked you; do not substitute.
```

Run independent work in parallel. Build then review is sequential: the
reviewer needs the artifact.

## 5. Review gate

1. Freeze the candidate and give it an ID (a version label, a commit hash, or a file checksum, which is a short fingerprint that changes when the file changes).
2. Send the reviewer the contract, the checks, and the exact candidate, not the builder's summary of it.
3. The reviewer returns PASS, FAIL, or UNVERIFIED for every check, each with evidence from that exact candidate (a short quote from the artifact, or the command or run and what it showed), then `ACCEPT <id>` or `REVISE <id>` with specific fixes. A demonstrated defect is FAIL. Missing evidence is UNVERIFIED. Either keeps the gate open.
4. On REVISE, send the findings to the builder. The new version gets a new ID, and earlier approvals no longer apply, because they judged different text. Review the new ID again.
5. The gate passes only when the reviewer accepts the final ID. Your own opinion, a missing review, or an approval of an older version does not count.

Judge findings against the checks. A preference outside the checks is a note, not a blocker; a real correctness, safety, or intent problem keeps the gate open even if no check names it.

Stop and bring the user one precise decision when a prerequisite is blocked, the checks conflict, a hard limit is reached, or the same finding returns with no new evidence. Keep the gate open; do not declare done because time ran out.

## 6. Report what ran

Lead with the outcome, then give the receipts:

```text
Result: <artifact path or link>, version <id>
Gate: ACCEPT <id> by <reviewer role> (or: open, with findings)
Checks: 1 PASS "<evidence>" ... N FAIL or UNVERIFIED "<evidence or reason>"
Team: role -> model/tool -> named by user? -> ran / failed / skipped
Effects: local only / pushed / published (state each separately)
Open: unresolved findings, skipped checks, decisions for the user
```

Redraw the Mermaid diagram with each box marked done, failed, or skipped. Name any seat that could not run instead of filling in its part.
