---
name: setup-docs
description: Set up one repository with a README for people, a short AGENTS.md linking to project context in Notion, and GitHub Issues for tickets. Use only when the user explicitly invokes $setup-docs.
disable-model-invocation: true
---

# Setup Docs

Run once per repository. Preserve existing docs and instructions. Leave migrations,
workspace onboarding, and ticket creation to separate requests.

## Find the project

1. Read the repository instructions, code, task runner, existing docs and GitHub
   remote. Identify the repository by owner and name. Check existing Notion links.
2. Use the connected Notion tools. Follow an existing Agent Operating Guide for
   project destinations if available. No workspace-wide setup is required.
   Prefer a supplied project URL or a verified link from the repo. Otherwise
   search for the repository URL and confirm the match before writing.
   If the workspace or parent is ambiguous, ask for the project or parent URL.
   If access is missing, report what is needed and continue independent local work.
3. Reuse the project page and relevant subpages. If the setup is already complete,
   report the links and stop. Tell the user which gaps you plan to fill.

## Fill the gaps

- **Notion** — Under the confirmed parent, create a project page if missing.
  Link the repository. Start with one page and add subpages only when warranted.
  Capture durable context such as terminology, decisions and their reasons,
  cross-component constraints, and hidden traps. Use evidence from the code,
  history and user. Link existing authoritative docs instead of duplicating them.
  Keep secrets and private material out of shared destinations.
- **GitHub Issues** — Verify the repository tracker and inspect existing labels.
  Document how the repo marks work ready, blocked or needing a decision.
  If there are no matching labels, use plain language in the issue. Do not
  create labels during docs setup. Keep tickets and their
  acceptance criteria, blockers, ownership and progress on GitHub. Link relevant
  Notion context when appropriate. Skip ticket databases and sync setup.
- **AGENTS.md** — Use [agents-template.md](assets/agents-template.md) for a
  missing file. For an existing file, add only missing routing guidance without
  rewriting existing sections. Keep essential commands and rules readable
  without Notion. Replace placeholders with verified links and drop unused rows.
  For public repos, omit private URLs and sensitive titles. Give a safe lookup
  hint instead. Never change sharing permissions to make a link work.
- **README.md** — Write only if missing. Cover purpose, installation, usage
  and reader-accessible links. Add user docs only on request. Add CONTRIBUTING.md
  only for outside contributors. Do not create CLAUDE.md. Flag existing
  CLAUDE.md or CLAUDE.local.md files that hide AGENTS.md without importing it.

## Verify

Check Git ignore rules with `git check-ignore -v`. If a global rule hides a
shareable AGENTS.md, add `!/AGENTS.md` to the repository's .gitignore.
Keep private instructions private and .local/ ignored. Verify paths, commands,
and links, including fetching the linked Notion pages. Report what was created,
reused or left unresolved, including any existing docs that overlap. Do not
commit unless asked. Mention that `$codify-rules` can turn rules into checks
without starting it.
