---
name: codify-rules
description: Turn one or more written rules into checks that a machine enforces, through compiler settings, lints, tests, a fast repository check or Git hooks. Repeatable, for whenever a new rule comes up. Use only when the user explicitly invokes $codify-rules.
disable-model-invocation: true
---

# Codify Rules

Run this whenever a rule should be enforced instead of remembered. Work only on
the rules the user names. If they name none, list the rules in `AGENTS.md`, the
docs and recent review comments, say which can be checked, and let the user
choose.

Do not merge, push or install hooks without the user's approval. Hooks apply to
every checkout of the repository, including those of other agents.

## 1. Place each rule

Extend what the project already has before adding anything. Use the earliest
place that can enforce the rule:

1. Compiler or existing linter setting
2. Custom lint rule, if the linter supports them and the rule is about code
3. Test in the normal suite
4. Repository check, for files, docs and private data
5. Written rule in `AGENTS.md`, only if it needs judgement

Read [enforcement.md](references/enforcement.md) first. It lists good
candidates and the mistakes that make a check useless.

## 2. Write the check

- Find out whether the code already follows the rule. Look at each case that
  does not. Fix it, or allow it by name with its reason.
- The error names the file and says what to do.
- Remove the written rule once the check covers it. Keep the reason if it is
  not obvious.

Starting points, for projects that have none:

- [check-rules.mjs](assets/check-rules.mjs): docs layout, links, sizes and
  private files. Matches the `$setup-docs` layout. Edit the settings, and
  delete the parts that do not apply.
- [lefthook.yml](assets/lefthook.yml): commit and push hooks.
- [check-message.sh](assets/check-message.sh): refuses AI attribution in commit
  messages. Only if the user wants that.

## 3. Prove it

- Break the rule once and confirm that the check rejects it. Confirm that the
  current code passes. Then run the project's normal checks.
- If hooks are new or changed, test them in a throwaway clone with its own bare
  remote:
  - Commit and push a good change, and read the output to confirm that the
    tests ran.
  - Commit and push a broken change, and confirm that each hook blocks it.
  - Commit from a linked worktree if the project uses them.

## 4. Report

Say what is now enforced and when, how long it takes, which exceptions you
allowed and why, and which rules stay written.
