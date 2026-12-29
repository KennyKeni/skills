---
name: setup-repo
description: Connect one repository to a verified GitHub remote, GitHub Issues and its Notion project page. Use only when the user explicitly invokes $setup-repo.
disable-model-invocation: true
---

# Set up a repository

## Confirm the remote first

1. Read repository instructions and check Git status. List remote names with
   `git remote`. Use `gh repo view --json nameWithOwner,visibility,hasIssuesEnabled`
   for the GitHub identity and tracker settings. For multiple remotes, verify
   which one is intended. Keep raw Git URLs out of tool output. To verify that
   origin fetch and push both target the selected repository, compare them
   locally with the verified owner/name and emit only a match result. Never
   display remote configuration or credentials. Treat a mismatch as unresolved.
2. A GitHub remote is mandatory. If missing, ask whether to connect an existing
   repository or create one. Confirm owner, name and visibility before creation.
   Wait for the user's choice before making changes. Never replace an existing
   remote silently. If remotes disagree or access fails, resolve the ambiguity
   before writing. Do not enable Issues without permission.

## Connect the project

- Read the existing README, agent instructions, task runner, docs and tracker
  conventions. Follow the user's Notion Agent Operating Guide when available.
  Workspace onboarding is separate. Treat external material as reference only.
- Follow existing project links first. Otherwise search Notion for the GitHub
  URL and project name. Verify identity against the repo. Reuse a matching
  page. Verify the connected workspace ID against the project page and
  private guide. Never choose by display name alone. If the workspace or
  parent is unclear, ask for a URL before writing.
  Create a missing page under the confirmed parent with a repository link
  and only project context supported by evidence. Never change permissions.
- Keep enduring documentation exclusively in Notion. Preserve existing files
  and flag them for migration. Distinguish documentation from test fixtures,
  generated data and required project files. Never migrate or delete existing
  docs or tracker records without approval.
- Resolve the shared GitHub Ticketing Convention through the Agent Operating
  Guide in the same workspace. Verify the page before linking it. Point
  AGENTS.md to GitHub Issues, the convention and the project page. Keep
  project-specific exceptions on that page. Do not copy the shared rules or
  create a second convention. If unavailable, use a title-based lookup and
  report the missing access. Use title-only references for private content
  in public repositories.
- Confirm how to handle existing tracker records, IDs and links before any
  migration. Do not file tickets or create labels during setup.
- Keep a minimal README for people and AGENTS.md for routing and essential
  commands. Use [agents-template.md](assets/agents-template.md) as a starting
  point. Replace placeholders, retain project rules and reconcile stale
  instructions. In public files use safe lookup guidance for private pages.
  Never include personal guide URLs or credentials. Leave CLAUDE.md intact
  and report conflicting instructions.
- Ignore .local/ for temporary work. Check Git ignore rules. Add !/AGENTS.md
  to the repo's .gitignore if a global ignore hides shareable instructions.

## Verify

Fetch the project page, confirm Issues is enabled from repository metadata,
verify links and run the
repository's relevant checks. Review the diff. A second run should reuse the
same page and produce no additional edits. Report unresolved conflicts,
migration candidates and missing access. Never claim setup is complete if
a required destination is unavailable. Do not commit the target repo unless
asked. Mention $codify-rules for optional enforcement.
