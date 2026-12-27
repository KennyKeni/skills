# PROJECT

One or two sentences: what it does and its current state.

## What matters

- What this project must never compromise on, and why.

## Terminology

- **TERM**: meaning. Only words that people mix up. Large layout: link the glossary instead.

## Rules

- Rules that need judgement, and mistakes that do real damage.

## Commands

- `COMMAND`: quick check while working
- `COMMAND`: before every commit

## Where code lives

| Working on | Code | Read |
| --- | --- | --- |
| AREA | `src/AREA/` | [docs/TOPIC.md](docs/TOPIC.md) |

## Documentation

Most code changes do not need a docs change. Agents can read the code.

- `docs/` holds decisions and their reasons, constraints that span components, and traps that are hard to see in the source. Before adding a paragraph, ask what a maintainer would get wrong without it. If the code answers that, leave it out.
- Do not list fields, files or counts, narrate control flow, or append change summaries. Anything that can drift will drift.
- A reason that matters in one place goes in a short code comment there.
- When a decision changes, rewrite or remove the text. Do not append. A new page needs a distinct, lasting reason to exist.
- Plans, reports and research notes go in `.local/` and are never committed.
