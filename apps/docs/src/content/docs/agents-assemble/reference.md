---
title: Agents Assemble reference
description: The contract, role choice, team diagram, briefs, review gate, report, and installation for each tool.
---

Agents Assemble turns one task into a small, checked team of AI agents. A sub-agent is a separate AI session with its own instructions. The coordinator is the agent running the skill: it plans, briefs, and judges, and it does not review its own team's work.

## Behavior

1. **Write the contract.** State the goal, the acceptance checks needed to cover it, the original inputs, the allowed effects for each role, and a stop rule. Every requirement the user stated stays a check, and no filler checks are added to reach a count. Each check passes on evidence tied to the exact candidate: something read in the artifact, or a reproducible observation such as a test run with its output. A runtime claim needs a run or is reported as unverified. If a check cannot be written yet, ask one question about it rather than dropping it or narrowing the goal.
2. **Check capacity, then pick roles.** Read current usage where the tool shows it; unknown usage is not spare capacity. Use any model or role the user named, otherwise pick by fit and by the tools each seat has. The default team is one builder and one reviewer. One writer per artifact; reviewers are read-only.
3. **Draw the team first.** Show a Mermaid flowchart (a plain-text diagram format that renders as boxes and arrows) of the user, the coordinator, each agent, and each handoff before any agent starts. The diagram is a plan, not proof that anything ran.
4. **Brief each agent.** Start real sub-agents with the tool's own feature: `invoke_subagent` in Antigravity, the Agent tool in Claude Code, or a direct request for a sub-agent in Codex. Each brief stands alone. Without a sub-agent feature the skill stops, because roles written in one conversation are role-play, not an independent review.
5. **Run the review gate.** Freeze the candidate with an ID (a version label, commit hash, or checksum). The reviewer gets the contract, the checks, and the exact candidate, and returns PASS, FAIL, or UNVERIFIED per check with evidence from that candidate, then `ACCEPT <id>` or `REVISE <id>`. A new version gets a new ID and a fresh review. The gate passes only when the reviewer accepts the final ID.
6. **Report what ran.** Lead with the outcome, give the receipts, and redraw the diagram with each box marked done, failed, or skipped.

## Inputs & outputs

Provide the task and, ideally, the acceptance checks and original material (files, links, your own words). The skill writes the checks itself when you leave them out.

You get the contract, the team diagram before work starts, each agent's brief, the reviewed artifact with its version ID, and a final report.

## States & edge cases

| Situation | What the skill does |
| --- | --- |
| One agent can do and check the work | Skips the team. Extra agents add cost and handoff loss. |
| No sub-agent feature in the tool | Says so and stops rather than role-playing a reviewer. |
| Usage or limits are unknown | Runs required roles and skips optional extra seats. |
| The reviewer asks for changes | Sends the findings to the builder, gives the new version a new ID, and reviews it again. Earlier approvals no longer apply. |
| A check needs a run the reviewer cannot do | Marks the check unverified and keeps the gate open. |
| A finding falls outside the checks | Treats a preference as a note. A real correctness, safety, or intent problem keeps the gate open. |
| A prerequisite is blocked, checks conflict, or the same finding returns with no new evidence | Stops and brings the user one precise decision. Time running out does not close the gate. |

## Data shape

The final report uses this layout:

```text
Result: <artifact path or link>, version <id>
Gate: ACCEPT <id> by <reviewer role> (or: open, with findings)
Checks: 1 PASS "<evidence>" ... N FAIL or UNVERIFIED "<evidence or reason>"
Team: role -> model/tool -> named by user? -> ran / failed / skipped
Effects: local only / pushed / published (state each separately)
Open: unresolved findings, skipped checks, decisions for the user
```

## Install for each tool

The `npx skills` CLI needs Node.js 22.20 or later. Install paths follow each tool's published documentation as of December 11, 2026.

### Antigravity (app, CLI, IDE extension)

```bash
# this project only (writes .agents/skills/agents-assemble/)
npx skills add ThatGuySam/skills --skill agents-assemble -a antigravity

# every project (writes ~/.gemini/config/skills/agents-assemble/)
npx skills add ThatGuySam/skills --skill agents-assemble -a antigravity -g
```

Manual install: copy the skill folder to `~/.gemini/config/skills/agents-assemble/` (global) or `<workspace>/.agents/skills/agents-assemble/` (project). Skill slash commands are documented for the Antigravity app and CLI: run it with `/agents-assemble`. In the IDE, ask for the skill by name or describe a task that needs a team. Sub-agents start with the `invoke_subagent` tool.

### Codex (CLI, IDE extension)

```bash
npx skills add ThatGuySam/skills --skill agents-assemble -a codex -g   # writes ~/.agents/skills/
```

Manual install: copy the skill folder to `~/.agents/skills/agents-assemble/` or `<repo>/.agents/skills/agents-assemble/`. Run it with `$agents-assemble` or pick it from `/skills`. In ChatGPT, type `@` to pick a skill.

Sub-agents are on by default in current Codex; ask for them explicitly. If they are off, check `enabled` under `[agents]` in `~/.codex/config.toml` (`agents.enabled`, default `true`).

### Claude Code

```bash
npx skills add ThatGuySam/skills --skill agents-assemble -a claude-code -g   # writes ~/.claude/skills/
```

Manual install: copy the skill folder to `~/.claude/skills/agents-assemble/` or `<repo>/.claude/skills/agents-assemble/`. Run it with `/agents-assemble`. Sub-agents use the Agent tool.

The skill is a single `SKILL.md`. [Skill files](https://github.com/ThatGuySam/skills/tree/main/skills/agents-assemble)
