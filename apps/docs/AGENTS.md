# Sam's Skills documentation handoff

This app documents the skills and their expected behavior.

Before writing, editing, reviewing, or planning any docs page, read [How we write docs](README.md#how-we-write-docs). It defines the phone-first layout for skill introduction pages and where detail belongs.

## Read the docs first

- Authoritative working source: `apps/docs/src/content/docs/`
- Built corpus: build the app and read `dist/llms-full.txt`
- Deployed production snapshot: `https://skills.samcarlton.com/llms-full.txt`

## Editing rules

- Keep installation commands aligned with commands actually supported by the current CLIs.
- Keep feature pages' **Behavior**, **Inputs & outputs**, **States & edge cases**, and **Data shape** sections complete when those contracts apply. For skills, they live on reference pages, not introduction pages.
- Keep each skill's examples, source references, and installation command aligned with its canonical directory under `skills/`.
- Record unresolved forks in `project/open-questions.md`; move resolved items to **Decided**.
- Update `project/changelog.md` with public behavior, packaging, or documentation changes.
- Keep the site fully public. Do not add the docs-spec auth Worker, `AUTH_SECRET`, private frontmatter, or gated `llms*.txt` routes.
- Never include credentials, private financial facts, client information, or machine-specific secrets.

## Verification

From `apps/docs`:

```bash
bun run build && (
  for c in "${DOCS_SPEC_CHECK:-}" \
    ../../.agents/skills/docs-spec/scripts/check.sh \
    "$HOME/.claude/skills/docs-spec/scripts/check.sh" \
    "$HOME/.codex/skills/docs-spec/scripts/check.sh" \
    "$HOME/.agents/skills/docs-spec/scripts/check.sh"; do
    [ -n "$c" ] && [ -f "$c" ] && exec bash "$c" "$(pwd)"
  done
  echo "docs-spec gate unavailable: no checker found; do not publish" >&2
  exit 1
)
```

The command uses the first docs-spec checker it finds (`DOCS_SPEC_CHECK`, the project copy, then installed copies); see `README.md`. A missing checker exits non-zero and is never a pass.

After a deployment, verify both availability and the changed content rather than relying on headers alone:

```bash
curl -I https://skills.samcarlton.com/
curl -I https://skills.samcarlton.com/llms-full.txt
curl -fsS https://skills.samcarlton.com/llms-full.txt | rg 'PLACEHOLDER_UNIQUE_CHANGED_TEXT'
```

Docs are not runtime tests for any skill. When distribution metadata changes, run and record clean-room installer checks.
