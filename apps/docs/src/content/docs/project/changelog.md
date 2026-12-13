---
title: Changelog
description: Public changes to the skills, distribution metadata, and documentation.
---

Dated changes to the skills, installation metadata, and documentation. Verification limits accompany the relevant entries.

## 2026-12-13

- [Zach Prompting](/zach-prompting/reference/) now checks for both excessive instructions and missing decisions. Its prompt doctor review separates wording problems from limits in the agent runtime. The new checks await comparative evaluation.
- [Sam's Skill Creator](/sams-skill-creator/reference/) now pins Zach Prompting at `bfea4bf`, so restoring Creator's locked dependencies brings in the prompt doctor guide. This is a targeted refresh of that one dependency; the other pins are unchanged. Both entry points still need a comparison on the same examples.
- [Agents Assemble](/agents-assemble/reference/) no longer requires 3 to 6 checks. The contract keeps every requirement the user stated and adds no filler. A check can pass on a reproducible observation of the exact candidate, such as a test run with its output, not only on reading the artifact. A runtime claim needs a run or is reported as unverified, and a criterion that cannot be written yet becomes a question instead of being dropped. Independent acceptance of the exact final version and re-review after changes are unchanged.
- The docs-site guides now find the docs-spec checker from an explicit path, a project copy, or an installed copy, and stop with a non-zero exit when none exists. A missing checker no longer looks like a skipped step and is never a pass.

## 2026-12-12

- Agent Verify now recommends GPT-6.3 Astra for authorized OpenAI reasoning escalation. Terra remains the initial worker and independent reviewer.

## 2026-12-11

### Prompt migration and audience checks

- Zach Prompting adds [GPT-6.3 Astra migration guidance](https://developers.openai.com/api/docs/guides/latest-model), including saved sessions and tests for removing broad instructions one at a time.
- Sam’s Status rechecks disputed labels against the requested delivery phase. Sam’s Gen Writing uses supplied evidence first and separates editorial notes from public copy. These changes have no measured performance claim.

### Agents Assemble joins the collection

- Team up a small group of AI agents for one task: a contract with acceptance checks, the fewest roles that fit, a Mermaid diagram of the team before anyone starts, real sub-agents, and an independent reviewer who must accept the exact final version. Install it with `npx skills add ThatGuySam/skills --skill agents-assemble`. The collection bundle is now 0.19.0. [Install and use](/agents-assemble/introduction/)
- At desktop width, the introduction page now opens with an original Agents Assemble logo: a three-part ring for the team, three nodes for the roles, and the reviewer's check mark.
- The logo is now a cinematic, green-lit beveled-metal wordmark: a parody lockup with AGENTS over ASSEMBLE, a big A inside a three-part ring, and the reviewer's check mark breaking out of it.
- On a first desktop visit, the logo now plays a four-second trailer-style reveal: letterbox bars, a green glow, a slam with a flash and a small shake, and a metal light sweep. Skip it with the Skip button or Escape; replay it any time with the button at the logo's corner. Later visits show the still logo, and the reveal never plays automatically when reduced motion is on.
- The logo is now carved stone: grey mineral faces with grain, pits and chipped edges, with green kept for the glow, the ASSEMBLE inlay and the check mark. It sits centred above the title, on phones too. The first-visit reveal is now a ten-second fullscreen trailer with huge close-ups of the lettering that ends by flying the logo into place; people who saw the earlier reveal see the new one once.
- For the DevFest talk, the reveal plays on every load of the page until midnight Central on 2026-12-11, then goes back to playing only on a first visit.
- The logo is now solid 3D stone: the reveal renders the lettering as extruded, bevelled stone in WebGL with moving light and real shadows, and the still logo gains side walls and a cast shadow. Browsers without WebGL2, or where the 3D part fails or loads slowly, get the 2D reveal instead.
- Written for the DevFest talk "The Ultimate Agent Team Up." It is a draft: the instructions passed an independent two-round review against each tool's documentation, but no live run has been tested yet. [Verification](/agents-assemble/verification/)

## 2026-11-24

### Luma Event Operations joins the collection

- Draft and manage the listing, registration, and guest communications for a specific Luma event you host. Install it with `npx skills add ThatGuySam/skills --skill luma-event-ops`. The collection bundle is now 0.18.0. [Install and use](/luma-event-ops/introduction/)
- The skill checks for automatic notifications before saving a change and asks for explicit scope before it promotes a listing or sends guest messages. It passed a small offline synthetic pilot. [Verification](/luma-event-ops/verification/)

## 2026-11-18

### Emily drafts messages

- New Draft mode writes a message you will send yourself, such as an email or text, with the manners built into the message rather than cited. A personal style skill, when loaded, sets the voice. No behavior was re-measured for this.

### Sam's Action Items

- Publish `sams-action-items`: turn a meeting into one compact, copyable tree of what remains, with your own notes kept word for word and transcript-only actions marked "(meeting)".
- It works with any transcript or notes source the agent can read, and uses Phone Size and Sam's Tree for the output.
- The instructions match the version Sam used privately, with personal paths and client names removed. Its evidence is one blind trial on one private meeting; there is no public eval yet. See [verification](/action-items/verification/).

## 2026-11-17

Zach Prompting now covers GPT-6.2 Astra and Sol, released today. The vendor reference covers dropping inherited brevity rules, standalone handoffs, when the model should stop to ask, how it should handle tests and visual work, the API parameter changes, and lost reasoning after prefix edits. [OpenAI’s GPT-6.2 guide](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.2-astra)

## 2026-11-12

### Phone Size sizes terminal replies for a phone

- A reply shown in a terminal, such as a Claude Code or Codex CLI session, is now sized for a phone terminal by default: 40 columns with a 2-column gutter, so 38 usable, and 20 rows. Say you are at a desk, give a size, or set `PHONE_SIZE_COLUMNS` and `PHONE_SIZE_ROWS` to change it.
- Fenced blocks, trees and tables must fit the columns. Prose still reflows. A long quoted label in a tree wraps onto continuation rows that keep the branch lines, long URLs go whole on their own line, and a table too wide to draw becomes short records. Code, commands and logs are never re-wrapped.
- New `scripts/terminal_fit.py` counts display columns in a draft, with 18 unit tests. Terminal replies end with a counted fit line in place of "Phone fit unverified".
- Sam's Tree and Sam's Status gained one line in the shared tree format: in a terminal, keep rows inside the columns and prefer two levels.
- An Agent Verify comparison with the previous version returned **improved on tested cases**, as a pilot of one run per case. A tree of eight long notes went from lines of 85 to 112 columns to 38 of 38, with every note word for word. A prose-and-links reply and a Linear-bound near-miss showed no regression.
- **The 40 and the 20 are assumptions.** No phone terminal was measured or seen. Both terminal replies ran about 41 rows against the 20-row budget and said that they scroll. Codex CLI is untested. The [recorded trials](https://github.com/ThatGuySam/skills/blob/main/skills/phone-size/evals/results.md) have the method and limits.

### Example prompts put the fill-in last

- Every example prompt with a `[bracketed]` fill-in now ends with it, so you can paste the prompt and backspace straight into the part you change. For example, Emily's prompt ends `My situation: [situation]`.
- Prompts with several fill-ins give the fixed instructions first and end with one labeled line for each fill-in. This covers the skill introduction pages, the Sales Research examples and setup, the Andrej Explain examples, and the HTMA Measure recipes.
- The wording changed; what each prompt asks for did not. No skill behavior was re-measured for this.

### Install boxes: a prompt for your agent, runners as tabs, a sheet on phones

- Every command that installs a named skill now opens on a **Prompt** tab: a short request to paste into an agent, which runs the install without questions, targets itself with `--agent`, confirms the skill's `SKILL.md` exists, and tells you to start a new session.
- The runner dropdown is gone. npx, bunx, pnx, mise, and Yarn dlx are tabs in the same group, after Prompt, each with its own mark. The prompt always uses npx, whichever runner tab you last picked. Commands that list, update, or remove skills show the runner tabs only.
- Under the prompt, **Open in ChatGPT** and **Open in Claude** open a [PrefillPrompt](https://prefillprompt.com) preview with that agent preset. The preview shows the prompt, lets you pick the app (Codex in the ChatGPT desktop app, or Claude Code) or the website, and remembers which you prefer. The prompt arrives filled in and waits for you to send it. A website chat cannot run the install on your computer.
- Your tab is remembered in this browser across pages and visits. A runner saved before this change still opens on that runner.
- Picking a tab adds it to the page address, so a shared link opens on it. For example, `https://skills.samcarlton.com/emily/introduction/?install=prompt`. A link's tab does not change what the visitor has saved.
- On a phone the six tabs do not fit, so the box shows one button with the current choice. It opens a bottom sheet with a Close button that also closes on Escape, a tap outside, or a downward drag. The research behind that choice is in the repository at `docs/research/install-picker-mobile-pattern-2026-11-12.md`.
- Checked in installed Chrome at 375 by 667 on all 14 skill introduction pages: with the Prompt tab showing, the title, the whole prompt, Copy, and the open-in buttons fit the first screen, and the example prompt starts just below it. The handoff from the preview to an installed app was not checked by the agent that built it, and neither were Firefox and Safari. With a runner tab showing, the example prompt also fits. Not checked: a physical phone, iOS Safari, and screen readers. The install command inside the prompt was run on two machines with `--agent claude-code codex`; the prompt itself has not yet been handed to a fresh agent.

### Emily joins the collection

- Emily answers etiquette questions from a bundled corpus of Emily Post's public-domain books: *Etiquette* (1922) as primary advice, *The Personality of a House* (1930) as adjacent context, and two earlier works for voice only. Install it with `npx skills add ThatGuySam/skills --skill emily`.
- Answers cite the passage, label it direct or inferred, and sort each historical rule as durable, contextual, or historical-only before recommending it. Safety, consent, accessibility, and honest boundaries override ceremony.
- The skill ships a local search script, a corpus builder that verifies pinned source hashes, and 14 search tests. Its eval suites stay in the maintainer's private repository.
- Retrieval measured on November 12: hit@5 of 0.9545 on the development suite and 1.0000 on the paraphrase suite, but 0.5714 on the sealed holdout against a 0.80 gate, so **the retrieval gate failed**. A behavior run recorded on August 9 passed 10 of 10 scenarios. [Verification](/emily/verification/) has the method and limits.
- The bundled texts are distributed on a U.S. public-domain basis. The skill is not affiliated with or endorsed by the Emily Post Institute.

## 2026-11-11

### Zach Prompting covers Claude Fable 5.2

- The vendor reference has a Claude Fable 5.2 and Mythos 5.2 section from Anthropic's November 9 guide: effort calibration, turns that end early, approval rules applied as written, code ownership wording, progress updates, subagent cost, cautions that pile up in memory and notes, carried-over instructions to remove or test, and final reports.
- Corrected API facts: Fable 5.2 enforces the history check on every account, so a changed prompt should start in new conversations. It rejects forced tool use. Progress updates need both the `display` setting and a client that renders thinking blocks.
- New portable rules: name the exact actions an approval rule covers and keep its exception in the same rule; delete cautions whose reason no longer holds, including those in memory, notes, and messages between agents; separate ordinary obstacles from deliberate blockers; say when delegation is worth its cost; ask for reports that make sense to a reader who has not seen the work; and add a vendor's sample prompt only for an observed behavior, measuring its token cost.
- Debug mode now reads the named model's section of the vendor reference before deciding whether a failure is a prompt problem or a runtime setting.
- A recheck of OpenAI's changelog and Using GPT-6 page found no new prompting guidance.
- An Agent Verify comparison with the November 4 version returned **mixed**: 10 of 10 against 7 of 10 on a Fable 5.2 migration case, a debug regression that was repaired and retested, and two unresolved items. [Verification](/zach-prompting/verification/) has the method and limits, and the [research memo](/research/zach-prompting-fable-5-2-guidance-2026-11-11/) has the sources.

## 2026-11-09

### Activity Monitor investigates freezes, hung apps, and hot daemons

- The skill now keeps investigating until the culprit and its owning app, the affected apps, the mechanism, and the trigger are settled from evidence, instead of stopping after one follow-up check. Recorded evidence of a past episode is read before suggesting a capture during recurrence.
- New recipes and four read-only scripts find apps that are not responding from WindowServer logs, re-check them so recovered apps are not reported as hung, count processes by name and owning ancestor, summarize wake times and recent reports, and condense `.diag` heaviest stacks.
- Hot root daemons are explained from readable DiagnosticReports, with a user-run `sudo sample` when more is needed, and restart advice depends on whether the trigger has cleared.
- Before explaining what a system component does, the skill checks a retrieved source: man pages and launchd jobs, Apple documentation and open source, then community forums, which count only as hypotheses. Looked-up claims are cited.
- The 80–120-word cap was replaced by required parts per symptom.
- A replay of a real session, with Claude Sonnet 5.5 and GPT-6-Luna, reported **improved on tested cases**, including two holdout cases; GPT-6-Luna still misses required parts in some trials. [Verification](/activity-monitor/verification/) has the details and limits.

### Private held-out evals and a leak check

- Some skills are now also measured by maintainer-only held-out evals built from real sessions, kept in a private repository. Public verification pages summarize their method and scores; contributors do not need them.
- CI and a new optional pre-push hook (`git config core.hooksPath .githooks`) run `scripts/check-private-leaks.mjs`, which blocks private eval canaries and raw macOS diagnostic files.

## 2026-11-05

### Sam's Skill Creator verifies with Agent Verify

- Every created skill, and every update that can change behavior, now goes through Agent Verify before the creator calls it working. Fresh workers try the skill in temporary directories, a separate QA agent grades the results, and the creator repairs and reruns. Review-only requests and corrections that cannot change behavior get structural checks only.
- Delivery status now follows the verdict: `validated` only for **meets checked criteria** or **improved on tested cases**, and `awaiting-evals` when verification is inconclusive.
- Agent Verify is a seventh locked dependency, pinned to `thatguysam/skills` commit `a2948b3`. Preflight and its tests now cover it.
- The delivery rule that uses `$global-skill-install`, when available, moved from a local copy into the published skill.
- A matched comparison on the three acceptance cases reported **improved on tested cases** as a one-run pilot. Creating a skill takes noticeably longer.

### Recorded skill demos

- Skill introductions now show **See it run**: a real Codex recording of the skill's default prompt on synthetic input. Skill READMEs show the same run as a GIF, and the repository README shows Agent Verify.
- `node scripts/demo.mjs` records each demo in a throwaway home with only that skill installed, renders a GIF and MP4, and embeds them. Captions state the recording date, Codex version, and playback speed. [`demos/README.md`](https://github.com/ThatGuySam/skills/tree/main/demos) explains fixtures and re-recording.
- Recordings replace the local account name with `demo`. Recording and the Documentation workflow refuse casts that show home-directory paths, personal email addresses, or token-shaped strings. Every transcript was reviewed before publishing; outputs are single pilot runs, not evaluations.

### `sams` bundle with short names, collection 0.17.0

- The marketplace plugin is now `sams` instead of `htma-measure`. Codex had listed every bundled skill as `htma-measure:<skill>`.
- Bundled skills drop their own `sams-` or `sam-` prefix: `/sams:tree` in Claude Code and `$sams:tree` in Codex, never `sams:sams-tree`. Standalone installs keep `sams-tree`.
- The bundle is generated into `bundle/` by `node scripts/skill-catalog.mjs`, and the docs build fails if it is stale. Manifests moved there too.
- With no Codex manifest at the repository root, a standalone skill symlinked into a clone keeps its plain name.
- The install command is now `sams@thatguysam-skills`. Remove `htma-measure@thatguysam-skills` before installing it. [Troubleshooting](/guides/troubleshooting/) has the commands.
- The installation table now lists standalone and bundled Codex selectors separately.

### Agent Verify improvement loop, collection 0.16.0

- Added a red-green-refactor improvement loop for prompts, skills, and instructions. It proves a poor score out of 10 on the unchanged artifact before any edit, keeps only single-change or linked rounds that break no passing check, stops on a plateau, a target, or a five-round cap, and confirms on holdout cases.
- The default policy follows Sam's choices: ten binary checks, a critical-failure cap of 4/10, red at ≤6/10 reproduced in 2 of 3 trials, and a plateau of two sub-1-point rounds once every failing check has been tried.
- Added `scripts/score_loop.py` for the ledger arithmetic, with synthetic fixtures and a bundled forward-test task.
- Published the [red-green-refactor research memo](/research/prompt-improvement-loops-2026-11-05/) on practitioner techniques, tools, and measurement rules. It notes that the Anthropic and OpenAI prompt improvers have been retired.
- Two forward tests on one synthetic task: the first exposed deadlocks that were then fixed, and the second reported **improved on tested cases** as a pilot. A later helper tightening was checked by replay only.
- The Agent Verify introduction now leads with the improvement-loop prompt. The repository instructions record that agents may deploy the docs site after a pushed change.

### Activity Monitor

- Add a portable read-only macOS resource diagnosis skill with a short, plain-language brief and a targeted next step.
- Ground interpretation in Apple documentation and practitioner investigations. Distinguish current contention, expected activity, historical counters, and unavailable measurements.
- Preserve clearly labeled synthetic captures, original responses, independent QA, and comparative limits. No expert-equivalence, statistical-significance, or physical chat-viewport claim is made.
- Source changes, local installation, remote publication, and documentation deployment remain separate states.

## 2026-11-04

### Phone-first skill introductions and dependency refresh, collection 0.15.0

- Every skill introduction now opens with the install command and a copyable example prompt that both fit on a 375 by 667 phone screen, followed by a short "Why use it" brief. A docs test enforces that opening.
- Moved behavior contracts, edge cases, data shapes, and maintainer setup into reference, setup, and design pages, so the full detail remains for agents and `llms-full.txt`.
- Fixed example prompts losing their frame and copy button: the install picker removed Expressive Code's page stylesheet along with the first code block. Install commands now wrap only between arguments.
- Refreshed Sam's Skill Creator dependencies (Anthropic creator, Automate Me, Poteto mode, Zach Prompting) and Sam UX Audit dependencies (Apple HIG, motion review) to their current upstream commits after reviewing the changes. Sam UX Audit now ignores a lens's standalone greeting rule. Both pass preflight and their tests.
- Upgraded the docs site to Astro 7.4, Starlight 0.42, starlight-llms-txt 0.12, and Wrangler 4.157.

### Zach Prompting guidance refresh and skill Quick starts, collection 0.14.0

- Refreshed Zach Prompting's vendor reference against the current OpenAI GPT-6 family (Astra, GPT-6.1 Sol, GPT-6.1 Terra, Luna) and Anthropic Claude 5.x family (Fable 5.1, Opus 5.5, Sonnet 5.5, Haiku 5.5) guides, checked November 4, 2026.
- Added portable editing rules for removing older-model workarounds, delivering the requested scope, counting only checks that exercise a change, separating untrusted content from instructions, checking time-sensitive facts, and controlling thinking through effort settings.
- Every skill introduction now opens with a Quick start containing an install command and an example prompt. A docs test keeps each catalog guide in that shape.
- Structural checks only. Whether the revised skill produces better revisions than the previous version remains `awaiting-evals`.

## 2026-10-31

### Agent Verify installation and discovery checks, collection 0.13.3

- Added installation verification that distinguishes source equality, fresh-process discovery and existing-process selector refresh.
- Documented standalone Codex copy installation and explicit update/reinstall handling, avoiding plugin ancestry inherited through direct checkout links.
- Added shared-installation ownership and before/after path checks after a concurrent writer replaced a tested installation.

### Standalone Agent Verify and required subagent QA, collection 0.13.2

- Clarified verification of new and existing code, skills, prompts, documents, and agent behavior through one standalone `agent-verify` skill with no HTMA dependency.
- Required fresh independent QA for completed verification verdicts and actual previous-version baselines for update comparisons. Runs without subagents report independent verification as inconclusive.
- Kept the legacy collection install key for compatibility. Individual installation uses `--skill agent-verify`.

### Agent Verify improvement design, collection 0.13.1

- Made the public `skills/agent-verify/` package the canonical authoring source.
- Added practical improvement targets, separate regression and improvement cases, grader controls, realistic task units and explicit preference-evidence limits.
- Added a sanitized previous-versus-updated pilot summary: one updated-version win and seven paired ties across sixteen verifier runs. The narrow gain was protocol completeness; private source material and worker artifacts are not published.
- Source publication and a successful documentation build do not imply a production website deployment.

## 2026-10-30

### Agent Verify, collection 0.13.0

- Published Agent Verify: verify, compare, and progressive-audit modes for agent or skill behavior, using isolated subagents, blinded QA, and an optional receipt checker for evidence integrity.
- Added a synthetic structural smoke test for `scripts/check_receipt.py` confirming it catches artifact hash tampering; see the [verification page](/agent-verify/verification/) for what that does and does not establish. No new behavioral audit of the skill's own judgment accompanied this packaging change.

## 2026-10-28

### Homepage and Sam's Env, collection 0.12.0

- Rebuilt the homepage with large Geist typography, a dark grid, restrained entrance motion, and accessible copy feedback. Every published skill card comes from the checked catalog, so new catalog entries appear automatically.
- Renamed the canonical `env-example` package to `sams-env`, matching Sam's Env's current invocation. Existing `/env-example/` documentation routes remain available; installation and invocation examples use the new skill name.
- Added the environment-example spacing checker and formatter, including checks for explanatory blocks, annotation adjacency, and commented assignments. Clarified setting-specific dashboard links and app-secret versus provider-token guidance.
- Phone Size was already published in collection 0.11.0; it requires no duplicate package or draft label. Commit, push, deployment, and live verification remain separate states.

## 2026-10-20

### Skill Creator docs and a shared collection catalog

- Split Skill Creator guidance into a first-use path, task examples, behavior and dependency reference, and verification and troubleshooting.
- Publish the documentation research behind these changes, with primary Stripe, Cloudflare, and Google sources.
- Drive complete skill listings and navigation from one catalog, checked against canonical skill directories and guide routes.
- Add CI checks for missing skills, stale generated lists, route failures, docs tests, and the production build.
- Keep skill instructions and plugin versions unchanged. Documentation checks do not establish new skill behavior or automatic discovery.

## 2026-10-16

### Phone Size, collection 0.11.0

- Add `phone-size`, a portable successor to phone-roll for concise task, decision, research and update content.
- Replace fixed cards and link counts with content-specific briefs and destination-native disclosure.
- Preserve evidence, uncertainty, scope, access and authority; distinguish content checks from actual rendered phone fit.
- Include independent synthetic trials and their scoped results. Automatic runtime discovery, native Linear write behavior and physical iPhones remain untested.
- Source publication and global installation do not imply documentation-site deployment.

## 2026-10-15

### Tree Visual Markers, Collection 0.10.1

- Require a meaningful emoji or visual marker on every tree row, including leaves and collapsed branches.
- Keep category markers distinct from work status; explicit no-emoji requests use compact text markers.
- Record the October 14 synthetic forward check and document repository-backed symlink installations for local development.
- Source publication does not imply a documentation deployment.

## 2026-10-12

### Sam's Skill Creator, collection 0.10.0

- Added `sams-skill-creator`, a single authoring workflow that consults relevant methods at each decision.
- Locked Anthropic Skill Creator, Writing for Agents, Automate Me, and Zach Prompting, with a separate Codex packaging snapshot and Poteto runtime support.
- Added frozen restores, read-only freshness checks, integrity tests, bundled synthetic cases, and honest baseline comparisons.
- Kept review-only tasks read-only and made history mining conditional on preference-based work.
- Recorded bounded authoring/review validation; automatic discovery and downstream use of generated skills remain untested.

## 2026-10-10

### Tree and Status, Collection 0.9.0

- Added independently installable `sams-tree` and `sams-status` skills.
- Kept familiar groupings, three displayed levels, collapsed branches, and `->` paths as the shared presentation defaults.
- Added phase-relative status, Needs Info, brief parent summaries, likely-stale markers, and source links outside the tree.
- Captured the confirmed design, glossary, synthetic evaluation requests, and [verification evidence](/tree-status/verification/).

## 2026-10-09

### Env Example and Collection 0.8.0

- Added `env-example` with pragmatic setup guidance and standard static `@env-spec` comments.
- Added a dependency-free Node.js checker, 11 behavioral tests, and a concise synthetic example.
- Restricted existing env input to committed, Git-tracked `.env.example` blobs; actual env files remain excluded.
- Added source-backed research, usage docs, and verification evidence. The checker intentionally supports a bounded static subset.

## 2026-10-07

### Sam's Gen Writing and collection 0.7.0

- Added `sams-gen-writing` for drafting, reviewing, and planning AI-assisted web content for Google Search.
- Grounded it in Search Central's generative AI, helpful content, and spam policy pages (checked October 7, 2026) and in speaker-attributed Search Off the Record remarks from 2021 to July 2026.
- Used Zach Prompting to keep one rule per behavior, explicit evidence tiers, no fabricated authors or experience, and four completion statuses.
- Added five synthetic smoke scenarios. No behavioral pass rate is measured yet; see [verification](/sams-gen-writing/verification/).

## 2026-10-02

### Andrej Explain mechanical checks, collection 0.6.1

- Added local Node text and SRT checkers with JSON reports and meaningful exit codes.
- Enforce explicit text contracts, semicolon checks, caption structure, ordering, overlap, and optional duration limits.
- Keep approximate STE length findings advisory and distinguish all script results from full compliance or semantic verification.
- Added boundary and CLI regression tests and wired the checks into the skill's verification step.

### Andrej Explain and collection 0.6.0

- Added `andrej-explain` for source-grounded explanations of ideas, code, research, and agent work.
- Merged both research threads, recovered the original post link with its indirect verification limit, and corrected the STE chart's TEST entry.
- Used Zach Prompting to preserve the explanation contract while making media, controlled-language rules, and learning checks conditional.
- Added an install-to-first-result guide, examples, behavior reference, and verification record informed by Stripe's documentation patterns.
- Added retained forward-use fixtures and package checks. See [verification](/andrej-explain/verification/) for observed results and limits; website deployment is separate.

## 2026-10-01

### Trunk-based contributions

- Merged the migration workflow and installation documentation into `main`.
- Made direct-to-`main` publication the default for ordinary authorized changes; explicit review requests, contributor access limits, and repository rules still take precedence.
- Kept validation, authorization, and no-force-push requirements. No branch protection, security, or permission settings were changed.
- Updated current installation instructions to use the published default branch rather than an unmerged PR preview.

### Backup-first GPT migration and collection 0.5.0 candidate

- Added private original-detail capture, checksummed file inventory, and explicit missing-file states before conversion.
- Documented the standard Agent Skills folder, local/repository delivery, and account-dependent ChatGPT Web plugin installation.
- Added a hand-test checklist; live owned-GPT parity and Web installation remain untested.
- Removed private workspace provenance from maintained documentation, aligned bundle versions and migration metadata, and stabilized the evaluation link.
- Hardened the recorded-evidence checker for optimized Python and pinned the current requirements retrospectively without claiming historical pre-run proof.

## 2026-09-26

### Custom GPT migration evaluations

- Added six synthetic migration fixtures with explicit expected requirements,
  retained conversion artifacts, and generated-skill response checks.
- Separated conversion inspection, task execution, destination delivery, and
  automatic discovery in the migration verification guidance.
- Recovered and ran the original docs-spec gate through its documented setup.
- Recorded current plugin, project-installation, skill, and documentation checks
  with live-integration and native-runtime limits. No deployment was performed.

## 2026-09-22

### Zach Prompting Sol and Luna guidance

- Added verified GPT-6 Sol and Luna API details and a conditional prompt migration checklist.
- Shortened skill activation metadata while preserving the newer Astra, session-authority, and delegation rules.
- Clarified approved preparation before outstanding action gates and source checks for exact model and runtime settings.
- Added representative comparison criteria; Sol and Luna behavior improvements remain awaiting evals. GitHub publication and website deployment are separate states.

## 2026-09-18

### Sales Research and Collection 0.4.0

- Packaged Sales Research as a self-contained skill with practitioner routing,
  primary-source links, and communication guidance.
- Removed private-workspace and companion-skill requirements from the portable version.
- Added installation instructions, seven prompt templates, a source guide, and
  a tester checklist. Existing synthetic scenarios remain unscored criteria.
- Updated collection discovery and plugin metadata. GitHub publication and
  website deployment remain separate from local validation.

## 2026-09-17

### Custom GPT migration

- Added `migrate-cgpt` for portable conversion to local agents, personal skills, and GitHub repositories.
- Preserve required outputs and authorization rules; track missing knowledge and Action integrations explicitly.
- Added conditional delivery, component mapping, verification, and dated source references.
- Added a guide and verification record. Documentation deployment remains a separate step.

## 2026-09-14

### Install command preferences

- Simplified the dropdown to tool names, hover states, and the selected checkmark; removed group headings and descriptions.

- Replaced the native selector with a custom ChatGPT-style menu, selected-item checkmarks, keyboard navigation, and viewport-aware positioning.
- Reduced the choices to npx, bunx, pnx, mise, and Yarn dlx. Migrate saved aliases without losing the runner preference.

- Added a shared runner picker for Skills CLI command blocks, with npx, bunx, pnpx, pnpm dlx, Yarn dlx, npm exec, mise, and pnx options.
- Remember the latest selection locally and synchronize it across command blocks, pages, and open tabs.
- Copy the selected command with its environment variables and multiline flags intact. Preserve the original npx examples for clients without JavaScript and the agent-readable docs.
- Disable code-font ligatures and preserve inline whitespace to make spaces before flags visible.

### Sam UX Audit and Collection 0.3.0

- Added independently installable `sam-ux-audit` for websites and GitHub repositories.
- Bundled the core audit method and pinned five upstream review dependencies with frozen installation and integrity checks.
- Added public smoke results for W3C before/after pages, GOV.UK, TodoMVC and Express. Findings distinguish observed behavior from source risks.
- Kept the stable marketplace install key and `sam` namespace. The GitHub package includes documentation source; website deployment is a separate action.

## 2026-09-05

### Documentation editing

- Applied p-unslop to maintained documentation, skill instructions, references, and the memo template. Replaced repeated introductions, abstract wording, and dense sentences with direct explanations.
- Preserved commands, schemas, citations, requirements, and recorded evaluation evidence.

### Zach Prompting Astra update

- Added conditional GPT-6 Astra guidance and dated source attribution.
- Clarified authorization carryover, instruction-conflict reporting, continuation after follow-ups, and proportional verification.
- Preserved the existing review, rewrite, debug, and migration modes and standalone install name.
- Behavioral improvement remains awaiting comparative evals; structural checks do not establish model performance.

## 2026-07-17

### 0.2.1

- Relocated the repository-wide [skill and instruction system audit](https://harness.docs.samcarlton.com/research/instruction-system-audit-2026-07-17/) and its remaining roadmap to Harness Atlas, while keeping the HTMA behavior contract in this collection.
- Strengthened HTMA Measure so missing value-of-information inputs remain `unknown` or explicitly qualitative instead of receiving numerical defaults.
- Added the VOI score state, nullable expected value, and missing-input contract to the feature and architecture documentation.
- Recorded the remaining audit sequence on the project roadmap.

## 2026-07-15

### HTMA Measure problem examples

- Added a source-backed guide to documented estimation pains, including budget-before-quote decisions, point-estimate risk, hidden work, target-price ambiguity, small samples, research stopping rules, and asymmetric error costs.
- Added copyable prompts that use explicit bracketed fields rather than fabricated measurements or realistic-looking placeholder results.
- Added a human-facing README beside the canonical HTMA Measure skill and aligned the root repository guide and Starlight navigation.

### HTMA Measure evaluation suite

- Ported the original generic HTMA scoring utilities and scrubbed aggregate H1-H12 history beside the skill.
- Added a transparent ten-case H12-derived regression packet, deterministic scorer, isolated Claude CLI runner, and recorded native-agent baseline.
- Used Zach Prompting to reconcile estimate-versus-block transitions, then compared the unchanged skill and two isolated candidates on the same regression suite.
- Added an explicitly synthetic six-case H13 acceptance suite for missing-threshold, current-lookup, ambiguous-target, and unavailable-private-actual behavior.
- Updated HTMA Measure so a missing threshold blocks only the action comparison when a numeric range remains responsible, while missing identifiers, current sources, and private actuals still block numeric output.
- Preserved the private boundary for source ledgers, raw historical outputs, mappings, human score sheets, and active sealed holdouts.
- Reclassified the sanitized H12 packet as a visible regression set; its results are not fresh holdout evidence.

### Sam's Skills collection

- Reframed the repository and documentation site as the collection of skills Sam uses and shares.
- Added collection-level About and Installation pages, and moved collection navigation ahead of skill-specific sections.
- Changed the bundled Claude Code namespace from `htma-measure` to `sam` while retaining the stable marketplace install key.
- Verified public commit [`8405b24`](https://github.com/ThatGuySam/skills/commit/8405b244fc09) through a fresh HTTPS marketplace install, strict manifest validation, component inventory, and recursive skill-content comparison.

### Zach Prompting

- Added the standalone `zach-prompting` skill for reviewing, rewriting, debugging, and migrating prompts and agent instruction artifacts.
- Added conditional GPT-5.6 and Claude Fable 5 guidance sourced from the official OpenAI and Anthropic prompting guides.
- Added four fresh-context forward uses covering rewrite, review-only, model migration, and a real repository instruction audit; recorded their scope and limitations on the verification page.
- Added the public Zach Prompting guide, examples, source attribution, and Skills CLI installation command.
- Verified the published GitHub commit with clean remote Skills CLI and Claude marketplace installs.

### Documentation collection

- Reframed the root README, docs landing page, navigation, and repository reference around a multi-skill collection while preserving the existing HTMA Measure documentation.

### 0.2.0

- Added Zach Prompting to the root `skills/` collection.
- Reframed the existing backward-compatible `htma-measure` marketplace plugin as the two-skill ThatGuySam Skills bundle.
- Preserved the existing Codex and Claude installation ID while documenting the bundled namespace and the one-skill Skills CLI path.

## 2026-07-11

### Documentation site

- Added the public Starlight documentation application at `apps/docs`.
- Added installation, usage, prompt, command, troubleshooting, feature, architecture, and reference pages.
- Added public `llms.txt`, `llms-full.txt`, and `llms-small.txt` outputs.
- Deployed the site at `https://skills.samcarlton.com`.

### 0.1.1

- Changed Claude's plugin source to the same marketplace repository.
- Removed the second GitHub SSH clone requirement.
- Documented the complete two-command Codex installation.

### 0.1.0

- Published the standalone `htma-measure` skill.
- Added Codex, Claude Code, and portable plugin manifests.
- Added the calibrated memo template, method map, output rubric, and local paid-quote adjustment.
- Sanitized personal and workspace-specific markers for public use.
