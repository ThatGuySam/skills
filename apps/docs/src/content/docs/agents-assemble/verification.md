---
title: Agents Assemble verification
description: Instruction review method, results, and what remains untested.
---

Agents Assemble is a draft. Its instructions passed an independent review; it has not yet been tested on a live run in any tool.

## Method and results

A fresh, read-only reviewer checked the instructions and install guide against six acceptance checks. It fetched each tool's official documentation for skill locations, invocation, and the sub-agent feature. The first round asked for fixes: an unverifiable Codex tool name, an outdated Codex setting, an unsupported claim about the Antigravity IDE, and undefined terms. After those fixes, a second round accepted the exact revised files.

| Check | Result |
| --- | --- |
| No private details | Pass |
| Tool names and install paths match official docs | Pass |
| Follows current prompting guidance | Pass |
| Readable by a beginner | Pass |
| Covers the contract, diagram first, read-only reviewer, per-check evidence, re-review of changed versions, and the report | Pass |
| License and attribution | Pass |

## Limits

This was a review of the written instructions, not a behavioral test. Live runs in Antigravity, Codex, and Claude Code, automatic skill selection, and the `npx skills` install for each tool remain untested. The suggested first test is the demo task from the introduction, run once in each tool: it passes if a diagram appears before agents start, a separate read-only reviewer returns PASS, FAIL, or UNVERIFIED per check, and a changed version gets a new ID and a fresh review.
