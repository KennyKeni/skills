---
name: setup-docs
description: One-time setup of a repository's committed docs in the style of Theo's T3 Code. README.md for people, a short AGENTS.md that points agents to the right page, and docs/ for decisions and hidden traps. Use only when the user explicitly invokes $setup-docs.
disable-model-invocation: true
---

# Setup Docs

Run once per repository. It creates the layout and the first pages. It is not a
cleanup: do not merge, move, rewrite or delete existing docs unless the user
asks for that.

The model is [T3 Code](https://github.com/pingdotgg/t3code): its `AGENTS.md` and
`docs/README.md` show the finished shape. Copy the structure, not the content.

## Layout

| File | Reader | Holds |
| --- | --- | --- |
| `README.md` | People who use the project | What it is, install, run, links. No agent instructions |
| `AGENTS.md` | Agents | What matters in this project, rules, commands, where code lives, which page to read |
| `CLAUDE.md` | Claude Code | One line: `@AGENTS.md` |
| `docs/` | Maintainers and agents | Decisions with reasons, limits that span components, hidden traps |
| `docs/user/` | End users (optional) | How to do a task, in the product's voice. No internals |
| `.local/` | This machine | Plans, reports, research, scratch. Never committed |

Pick the size of `docs/`:

- **Small** (default): flat `docs/<topic>.md`. The table in `AGENTS.md` is the
  index.
- **Large**: use it when there are several apps or packages, or release and
  debugging steps that need their own pages.
  - `docs/README.md`: the index. User docs first, then internals in reading
    order, then runbooks.
  - `docs/internals/NN_name.md`: decisions and constraints. `00_glossary.md`
    defines shared terms.
  - `docs/operations/NN_name.md`: setup, release and debugging runbooks.

Add `docs/user/` only if the user wants it. Add `CONTRIBUTING.md` only if
outside people contribute.

## Steps

1. Read the code, the task runner and any existing docs. If the layout is
   already there, say so and stop.
2. Tell the user the size and topics you chose, and whether you add user docs.
   Ask only if it is truly unclear.
3. Write `AGENTS.md` from [agents-template.md](assets/agents-template.md). Keep
   it short, because agents load it every time. Drop sections with nothing real
   to say.
4. Write `CLAUDE.md` and, if it is missing, `README.md`. If either already has
   other content, leave it and report it in step 8.
5. Write a page only when there is something a maintainer would get wrong
   without it. Take it from the code, history and the user. Never invent a
   reason. Two good pages beat eight empty ones.
6. Global Git settings may ignore `AGENTS.md` and `CLAUDE.md`, and then Git
   leaves them out of commits without a word. Check with `git check-ignore -v`
   and add `!/AGENTS.md` and `!/CLAUDE.md` to `.gitignore` if needed. Ignore
   `.local/`. If the instructions must stay private, stop and ask.
7. Check that every link, path and command you wrote exists.
8. Report what you created and list existing docs that do not fit the layout.
   Let the user decide about those. Do not commit unless asked.

Mention that `$codify-rules` can turn the written rules into checks. Do not
start it.
