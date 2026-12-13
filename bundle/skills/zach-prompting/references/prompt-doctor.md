# Prompt doctor

Use review mode unless asked to edit. For a collection, inventory active entry points, distinguish originals from generated copies and fixtures, and say which candidates you read in context. Length and emphatic words can help find candidates. Neither proves a problem.

## Diagnose a decision

- **Over-prompting.** Try removing one demand mentally. Does a real dependency require that order? Would the reviewer see independent evidence? Does a specialist need different context? If the answer is unclear, test making the step conditional. Keep checks that protect permissions, prevent irreversible errors, or catch a demonstrated failure.
- **Under-prompting.** Walk through a normal case and a boundary case. Look for missing inputs, competing sources of truth, unclear evidence, or no safe action on partial success. Supply the smallest decision rule or contrasting example that resolves the ambiguity.
- **Runtime.** Check whether overlapping tools, a hidden deadline, truncated output, or a stale effort setting explains the trace. Expose accurate remaining resources when available and keep hard caps. Preserve narrow tools that enforce access boundaries. Avoid invented countdowns or pressure to work harder.

For example, “always fetch the order again” wastes a read when a receipt already proves the change. “Handle refunds” leaves authority and uncertain outcomes open. A scoped alternative is “For an approved refund, record the confirmation ID. If the response is ambiguous, check status before retrying. Escalate unresolved status without resubmitting.”

Rank findings by consequence. Give the location, observed rule or gap, likely effect, smallest fix and a pass condition. Distinguish reproduced failures from hypotheses. Compare original and candidate on the same model, tools and inputs, changing one factor at a time. Check completion and boundary violations before comparing calls, time or cost. Stop retries at the agreed limit and return specific failures.

## Sources reviewed December 13, 2026

- Lance Martin, [Unhobbling agent harnesses](https://claude.dev/blog/unhobbling-agent-harnesses/). Its support examples illustrate tradeoffs. Measure on the target workload before inferring savings.
- The article links to [Anthropic’s Claude API skill](https://github.com/anthropics/skills/tree/main/skills/claude-api) for prompt and harness audits, [Harness design for long-running apps](https://www.anthropic.com/engineering/harness-design-long-running-apps) for where evaluation belongs, and [Claude prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) for model-specific behavior.
- Companion reading, [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents), explains how to avoid both brittle scripts and vague goals.
