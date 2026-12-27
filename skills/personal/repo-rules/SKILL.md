---
name: repo-rules
description: Set up or clean up a repository's committed docs and turn its written rules into checks. Gives README.md, AGENTS.md and docs/ one job each, merges scattered Markdown files, then enforces rules with a fast check, lints and Git hooks. Use only when the user explicitly invokes $repo-rules or asks to set up a repository with this layout.
---

# Repo Rules

Two goals: few, short, true documents, and as many rules as possible enforced
by a machine instead of written down.

Work on a branch or worktree. Do not merge, push or install hooks without the
user's approval. Hooks apply to every checkout of the repository, including
those of other agents.

## Options

- **User docs** (`docs/user/`): off by default. Add them only if the user asks,
  or the project already has end-user guides that do not fit in the README.

State which options you use. Ask only if it is truly unclear.

## Layout

| File | Reader | Holds |
| --- | --- | --- |
| `README.md` | People | What it is, setup, how to run it, links. **No agent instructions.** |
| `AGENTS.md` | Agents | An area-to-page "read first" table, rules that need judgement, key commands, docs rules |
| `CLAUDE.md` | Claude Code | One line: `@AGENTS.md` |
| `docs/<topic>.md` | Maintainers and agents | Decisions with reasons, limits that cross files, hidden traps |
| `docs/user/<topic>.md` | End users (optional) | How to do something. No internals |
| `.local/` | This machine | Plans, reports, research, scratch. Never committed |

Start `AGENTS.md` from [agents-template.md](assets/agents-template.md). Global Git
settings may ignore it and `CLAUDE.md`, and then Git leaves them out of commits
without a word. Add `!/AGENTS.md` and `!/CLAUDE.md` to the repository's
`.gitignore`.

A repository whose instructions must stay private keeps them in `.local/`
instead. Do not use this layout there.

## 1. Merge the docs

1. List every tracked Markdown file with its size. Read each one in full before
   you cut from it.
2. Choose about four to eight topics that match how people work on the project.
3. For each passage ask what a maintainer would get wrong without it. If the
   code, `--help` or a schema answers that, leave it out. Check that it does
   before you drop a hard-won fact.
4. Keep decisions and reasons, thresholds and why they have that value, claims
   the project must not make, and formats that the code does not show clearly.
   Drop field lists, file catalogs, counts, command walkthroughs and progress
   notes. They drift.
5. Move open plans to `.local/`. Fix every reference to a moved file, including
   comments in code.

Other agents may be editing the same files. Ask them to pause, or say so to
the user, before you start.

## 2. Turn rules into checks

List every rule in the docs, instructions and review habits. Put each in the
earliest place that can enforce it:

1. Compiler or linter setting
2. Test in the normal suite
3. Repository check, from [check-rules.mjs](assets/check-rules.mjs)
4. Written rule in `AGENTS.md`, only if it needs judgement

Remove a written rule once a check covers it. Read
[enforcement.md](references/enforcement.md) before you write the checks. It
lists good candidates and the mistakes that make a check useless.

For hooks, start from [lefthook.yml](assets/lefthook.yml). Add
[check-message.sh](assets/check-message.sh) if commits must not carry AI
attribution.

## 3. Prove it

- Run the full checks on the branch.
- In a throwaway clone with its own bare remote, install the hooks. Break each
  rule once and confirm that it is rejected. Confirm that a good commit passes.
- Push a new branch from the clone and read the output to confirm that the
  tests ran. Push a broken commit and confirm that it is blocked.
- Repeat a commit from a linked worktree if the project uses them.

## 4. Hand over

Report the size before and after, what is enforced and when, how long the hooks
take, anything you were unsure about dropping, and rules that stay written.
Then ask to merge and enable the hooks.
