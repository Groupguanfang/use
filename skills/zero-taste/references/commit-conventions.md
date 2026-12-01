# Commit Conventions

Apply this to every Git project with a package manifest, including non-JS/TS Vite+ projects. Commits are interactive: Commitizen collects the type, scope, and message, then commitlint validates the result.

## Install

Install the tooling with the project's package manager:

```bash
vp add -D @commitlint/cli @commitlint/config-conventional @commitlint/cz-commitlint @commitlint/types commitizen conventional-changelog-conventionalcommits inquirer
```

Do not add a `scripts` field or a `scripts.commit` entry to any `package.json`. Add the task to `vite.config.ts` instead:

```ts
export default defineConfig({
  run: {
    cache: true,
    tasks: {
      commit: { command: 'vp exec git-cz', cache: false },
    },
  },
})
```

Run `vp run commit` for an interactive commit. Keep this task non-cached so the prompt always runs.

## Commitizen Configuration

Put the Commitizen adapter in the root `package.json`:

```json
{
  "type": "module",
  "config": {
    "commitizen": {
      "path": "@commitlint/cz-commitlint"
    }
  }
}
```

This is configuration, not a script. It does not violate the no-`scripts` rule.

## Commitlint Configuration

Copy [the commitlint asset](../assets/commitlint.config.ts) to the repository root as `commitlint.config.ts`. It extends `@commitlint/config-conventional` and adds an emoji-aware parser. The file uses top-level await, so the root package must use `"type": "module"`.

The default conventional types and emoji prefixes are:

| Type | Example |
|---|---|
| `build` | `🛠️ build(scope): message` |
| `chore` | `♻️ chore(scope): message` |
| `ci` | `⚙️ ci(scope): message` |
| `docs` | `📚 docs(scope): message` |
| `feat` | `✨ feat(scope): message` |
| `fix` | `🐛 fix(scope): message` |
| `perf` | `🚀 perf(scope): message` |
| `refactor` | `🔨 refactor(scope): message` |
| `revert` | `🗑️ revert(scope): message` |
| `style` | `💄 style(scope): message` |
| `test` | `🚨 test(scope): message` |

The reference parser makes `scope` optional. If a project requires a scope, add validation to the `scope` prompt question rather than changing the example format silently.

## Git Hooks

Keep the hooks in the repository's root `hooks/` directory, not `.vite-hooks` or `vite-hooks`:

```text
hooks/
├── pre-commit          # vp staged
├── commit-msg          # vp exec commitlint --edit "$1"
└── prepare-commit-msg  # exec < /dev/tty && vp exec git-cz --hook || true
```

Create `hooks/pre-commit`:

```sh
#!/bin/sh
vp staged
```

Create `hooks/commit-msg`:

```sh
#!/bin/sh
vp exec commitlint --edit "$1"
```

Create `hooks/prepare-commit-msg`:

```sh
#!/usr/bin/env sh
exec < /dev/tty && vp exec git-cz --hook || true
```

Make all three executable:

```bash
chmod +x hooks/pre-commit hooks/commit-msg hooks/prepare-commit-msg
```

Then enable the Vite+ dispatcher from the Git root:

```bash
vp hooks enable --hooks-dir hooks
```

Commit the hook scripts and the commitlint configuration. Ignore the generated `hooks/_/` directory. Do not add a `setup:hooks` task or package script; a fresh clone runs `vp hooks enable --hooks-dir hooks` once, as documented in the project README.

The `prepare-commit-msg` hook is best-effort: it opens Commitizen for interactive commits and uses `|| true` so non-interactive environments do not fail while creating a commit. The `commit-msg` hook remains the mandatory validation.

## Verify

- Run `vp run commit` and confirm the interactive prompt opens.
- Run `git commit` in a disposable branch and confirm the same prompt opens; verify `git commit -m` still runs commitlint through `commit-msg`.
- Verify a valid message such as `✨ feat(core): add parser` passes.
- Verify an invalid message, such as one without an emoji or unknown type, is rejected.
- Run `vp exec commitlint --from HEAD~1 --to HEAD` after a valid commit.
- Confirm `core.hooksPath` points at `hooks/_`, all three hook files are executable, and no `package.json` has a `scripts` field.
