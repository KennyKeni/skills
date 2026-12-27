# Enforcement

## Where checks run

| When | What | Budget |
| --- | --- | --- |
| Before a commit | Formatting, repository rules, commit message | About a second |
| Before a push | Lint, types, full tests | About a minute |
| CI, if the project has it | The same commands | |

Hooks can be skipped, so they are a convenience. With several contributors, CI
must run the same commands. Put each command in the project's task runner and
let hooks and CI call that.

## Good candidates

- Markdown only in the allowed places, and every page linked from `AGENTS.md`
- Size limits for `AGENTS.md`, `README.md` and pages. Agents load these often.
- Links, headings, file paths and task names in the docs that must exist
- No agent instructions in `README.md`
- No private data, build output, databases, `.env` files or very large files.
  `.gitignore` does not stop `git add -f`.
- Only named files may use the network, or a given dependency
- Only approved hosts in the source
- Two implementations that check each other must not share code
- Launch guards such as `noindex`, until someone approves the launch
- A silenced lint needs a reason. Rust: `allow_attributes_without_reason`.
  ESLint: `@eslint-community/eslint-comments/require-description`.
- A forbidden language feature, such as `unsafe_code = "forbid"` in Rust

Leave judgement alone. "Is this evidence strong enough?" is not a check.

## Mistakes to avoid

- **A hook that skips.** lefthook skips a `pre-push` command when it finds no
  changed files, and still reports success. Set `files` as in the template and
  read the output of a real push.
- **Git variables in hooks.** Git sets `GIT_DIR` and others. Tests that call Git
  then touch the wrong repository. Unset them.
- **A rule that fails on day one.** Find out first whether the code already
  follows it. If not, look at each case. It may be deliberate, and then the
  exception needs a comment with its reason.
- **An exception list that grows.** For old problems, list the current cases and
  say that the list must not get longer.
- **A limit that cuts knowledge.** Give a page with irreplaceable content a
  higher limit, with the reason beside it.
- **An error without a way out.** Every message names the file and what to do.
