# Vite+ Toolchain Reference

Use Vite+ for JS/TS projects by default. A project whose primary language is not JS/TS may also use Vite+ as its task runner, but its native language tooling remains authoritative.

Vite+ discovers packages through `package.json`, including for non-JS/TS projects. A Vite+ project therefore needs a root `package.json` (and package manifests for workspace members) even when it contains no JavaScript source.

Install the local toolchain with `vp add -D vite-plus`, or use the equivalent command for the project's package manager. Projects created by `vp create` already include it.

## Package and Task Layout

Keep every `package.json` manifest free of the `scripts` field. A JS/TS project manifest should look like this, with no `scripts` key:

```json
{
  "private": true,
  "type": "module",
  "packageManager": "pnpm@<latest-stable>"
}
```

Put runnable commands in `vite.config.ts` under `run.tasks`:

```ts
import { defineConfig } from 'vite-plus'

export default defineConfig({
  check: {
    lint: false,
    fmt: false,
  },
  run: {
    cache: true,
    tasks: {
      dev: { command: 'vp dev', cache: false },
      build: 'vp build',
      lint: 'eslint .',
      format: { command: 'eslint . --fix', cache: false },
      typecheck: 'vp exec tsc --noEmit',
      commit: { command: 'vp exec git-cz', cache: false },
      test: 'vp test',
    },
  },
})
```

Use `vp pack` for a library build instead of `vp build`. Set `cache: false` on development servers, watchers, and source-rewriting tasks. Keep `run.cache: true` at the workspace root and define package-specific tasks in each package's `vite.config.ts`. In a non-JS/TS project, replace the `lint`/`format`/`typecheck` tasks with native language commands.

Run tasks through `vp run`, for example `vp run lint`, `vp run build`, or `vp run @scope/pkg#build`. Do not recreate the removed commands as `package.json` scripts.

For interactive commits, run `vp run commit`. Commitizen is configured by [the commit conventions reference](commit-conventions.md); keep the `commit` task non-cached so the prompt always runs.

## Latest pnpm

Resolve the latest stable pnpm at setup time:

```bash
vp env pin pnpm@latest --target package-manager
```

This writes an exact `packageManager` version to the workspace root `package.json`. Commit that field and the generated `pnpm-lock.yaml`; do not copy a stale pnpm version from this reference. In a fresh project, also create `pnpm-workspace.yaml` when the project has workspace packages.

## TypeScript 6 and 7

For a project with JS/TS files in scope for ESLint, install TypeScript 6 as `typescript` and TypeScript 7 as an npm alias:

```bash
vp add -D typescript@6 @typescript/native@npm:typescript@7
```

ESLint resolves the normal `typescript` dependency, so it uses TypeScript 6. The `@typescript/native` alias provides the TypeScript 7 `tsc` binary used by `vp exec tsc --noEmit`. Verify with `pnpm exec tsc --version` (7.x) and `node -p "require('typescript').version"` (6.x).

## Disable Oxc

Oxlint and Oxfmt are bundled with Vite+ but must not be used for project lint or format:

- Set `check.lint: false` and `check.fmt: false` in `vite.config.ts`.
- Do not add Oxc config files or Oxc tasks, and do not use `vp lint`, `vp fmt`, or `vp check` for lint/format.
- Keep `oxc.enable.oxlint: false` and `oxc.enable.oxfmt: false` in the checked-in VS Code settings.

## Git Hooks and vp staged

For a JS/TS project, configure staged ESLint checks in the root `vite.config.ts`:

```ts
import { defineConfig } from 'vite-plus'

export default defineConfig({
  staged: {
    '*.{js,jsx,ts,tsx,mjs,cjs,mts,cts,vue,svelte,astro,json,json5,jsonc,yml,yaml,toml,md,css,scss,less,pcss,postcss,html,htm,xml,svg,graphql,gql}': 'eslint --fix',
    '*': 'sh -c "vp exec tsc --noEmit" --',
  },
})
```

The `sh -c ... --` wrapper prevents lint-staged from appending staged filenames to `tsc --noEmit`, so TypeScript keeps using `tsconfig.json`.

For a non-JS/TS project, keep the same `staged` structure but map file globs to native commands such as `cargo fmt`; do not add `eslint --fix` to a project without JS/TS source. If that project later adds JS/TS files in scope for ESLint, add the TypeScript 6/7 dependencies and the `tsc --noEmit` staged entry.

Create `hooks/pre-commit` in the Git root:

```sh
#!/bin/sh
vp staged
```

Make it executable, then enable the dispatcher from the Git root:

```bash
chmod +x hooks/pre-commit
vp hooks enable --hooks-dir hooks
```

This sets `core.hooksPath` to `hooks/_` and generates the dispatcher there. Commit `hooks/pre-commit`; ignore the generated `hooks/_/` directory. Never create or migrate to a `vite-hooks` or `.vite-hooks` directory. Do not add a `setup:hooks` task or package script: a fresh clone runs `vp hooks enable --hooks-dir hooks` once, and the project README should say so.

When creating or migrating with Vite+, pass `--no-hooks` so the default hook directory is not created, then install the `hooks/` layout above.

## Verification

- Use `vp run --json` to confirm the root and every subpackage expose the expected tasks.
- Confirm `run.cache: true` at the workspace root and `cache: false` on non-cacheable tasks.
- Confirm every `package.json` omits `scripts`, uses `"type": "module"`, and the workspace root has the latest resolved `packageManager`.
- Confirm the JS/TS project has `typescript@6` and `@typescript/native@npm:typescript@7`, `vp run typecheck` runs `tsc --noEmit`, and `vp staged` includes the same check.
- Confirm `vp run commit` opens the commitizen prompt and the `commit` task is present in `vp run --json`.
- Confirm `vp hooks status` reports the `hooks/_` dispatcher and that the committed `hooks/pre-commit` runs `vp staged`.
