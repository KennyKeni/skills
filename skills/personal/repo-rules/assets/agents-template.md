# PROJECT

One or two sentences: what it does and its current state.

## Read first

| Working on | Read |
| --- | --- |
| AREA, `src/AREA/` | [docs/TOPIC.md](docs/TOPIC.md) |

## Rules

- Only rules that need judgement. A check covers the rest.

## Commands

- `COMMAND`: quick check while working
- `COMMAND`: before every commit

## Docs

- Write down decisions with their reasons, limits that cross files, and hidden traps. If the code answers the question, leave it out.
- Do not list fields, files or counts. They drift.
- Rewrite or remove outdated text instead of appending. Add a page only for a lasting topic that fits none of these.
- `scripts/check-rules.mjs` enforces where docs live, their length and their links. Prefer a new check there over a new written rule. Do not raise a limit to get past it.
- Plans, reports and research notes go in `.local/`.
