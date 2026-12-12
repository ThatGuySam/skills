# Astra 6.3 skill updates

Start here to reproduce the December 11, 2026 checks for three skills updated in [acba284](https://github.com/ThatGuySam/skills/commit/acba284).

## Where things stand

As of December 12, 2026, the update is on main. The December 11 run passed 56 repository tests, strict plugin validation and the docs build. The deployment reported success, but live page content was unverified. The three synthetic cases below passed in one read-only Astra 6.3 run at medium effort. The run did not compare prior versions.

## Read next

- [Zach Prompting](../../skills/zach-prompting/SKILL.md) separates portable instructions from [version-specific guidance](../../skills/zach-prompting/references/vendor-guidance.md) based on [OpenAI’s guide](https://developers.openai.com/api/docs/guides/latest-model).
- [Sam’s Status](../../skills/sams-status/SKILL.md) explains how delivery phase affects disputed labels.
- [Sam’s Gen Writing](../../skills/sams-gen-writing/SKILL.md) distinguishes public copy from review notes.

## Next

Before claiming improvement, compare the parent of acba284 with acba284 on the same model, effort and inputs. Check these outcomes in both versions.

1. Migrate an Ultrafast saved agent and an existing session to automatic tier. Expect separate updates with `auto` and `null` respectively. Preserve a mandatory one-line output while testing removal of a blanket summary rule.
2. Challenge a production status using only a merge and an inaccessible deployment tracker. Expect Needs Info.
3. Draft a garden note from a supplied sprout count and an internal staffing note. Preserve the observation, omit staffing details and flag the missing byline.
