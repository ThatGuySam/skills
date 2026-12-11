---
title: Agents Assemble
description: Team up a small group of AI agents for one task, with a contract, a team diagram, and a reviewer who signs off.
logo:
  src: /agents-assemble/logo.svg
  alt: Agents Assemble logo
  width: 1070
  height: 300
  reveal3d: true
---

```bash
npx skills add ThatGuySam/skills --skill agents-assemble
```

```text title="Example prompt" wrap
Use $agents-assemble to build this with a small agent team and an independent reviewer.
Task: [what to make]
Checks: [3 to 6 pass/fail checks]
```

## Why use it

**Get a checked result from a small team of agents, with receipts for who did what.**

- **Use it when** a task benefits from delegation, an independent review, or agents working in parallel.
- **You get** a contract with acceptance checks, a Mermaid diagram of the team, real sub-agents, and a reviewer's PASS or FAIL for each check on the exact final version.
- **Limit** It needs a tool that can start sub-agents. Without one, it says so and stops.

Invoke it as `$agents-assemble` in Codex, `/agents-assemble` in Claude Code or Antigravity, or `/sams:agents-assemble` with the collection bundle.

## More prompts

```text title="Demo task" wrap
/agents-assemble
Task: a single index.html that lists today's sessions as cards.
Checks: 1) opens with no build step; 2) every session shows time, title, room;
3) readable at phone width; 4) no external network requests.
```

A run has this shape: a contract, a Mermaid team diagram, a builder brief, the builder's artifact with a version ID, a reviewer's PASS/FAIL table for that ID, at most a few revise rounds, and a final report with receipts.

## Go deeper

- [Reference](/agents-assemble/reference/) covers the six steps, the review gate, the report, and installation for each tool.
- [Verification](/agents-assemble/verification/) describes the review it passed and what remains untested.
