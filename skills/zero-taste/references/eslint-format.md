# ESLint Format Reference

This reference applies to JS/TS projects. Do not turn a Rust or other non-JS/TS project into an ESLint project solely because it has JSON, TOML, or Markdown files. Use [the Vite+ toolchain reference](vite-plus-toolchain.md) for task and hook wiring.

`naily-eslint-config` extends `@antfu/eslint-config` and enables TypeScript support by detecting a `typescript` package. If ESLint cannot resolve `typescript`, JS/TS files cannot be linted or formatted.

`naily-eslint-config` declares `eslint` and `@antfu/eslint-config` as peer dependencies. pnpm does not hoist peers into the project root, while the VS Code ESLint extension resolves both from the workspace root. Install `eslint` and `@antfu/eslint-config` at their latest published versions as direct devDependencies of the root package, next to `naily-eslint-config`. Without them the editor cannot load the config and save-time fixes do not run, even when `vp run lint` still works through pnpm's own resolution.

For every project with JS/TS files in scope for ESLint, install the packages below. TypeScript is installed twice on purpose:

```bash
vp add -D naily-eslint-config eslint@latest @antfu/eslint-config@latest typescript@6 @typescript/native@npm:typescript@7
```

The manifest uses an npm alias for the second major. The ranges below are illustrative; keep whatever the installer writes for the latest releases:

```json
{
  "devDependencies": {
    "@antfu/eslint-config": "^9.5.1",
    "@typescript/native": "npm:typescript@^7.0.2",
    "eslint": "^9.0.0",
    "naily-eslint-config": "^0.2.0",
    "typescript": "^6.0.3"
  }
}
```

Keep `eslint`, `@antfu/eslint-config`, and `naily-eslint-config` in the root manifest even in a pnpm workspace; do not rely on a subpackage or a transitive copy. If pnpm reports a peer conflict while installing the latest versions, use the range `naily-eslint-config` declares for that peer.

Keep `typescript` pointing to major 6. `@typescript-eslint` resolves that package for TypeScript-aware ESLint rules and does not support major 7 under its normal package name. The `@typescript/native` alias exposes the major 7 `tsc` binary; `pnpm exec tsc --noEmit` should resolve to TypeScript 7. Verify this with `pnpm exec tsc --version` and verify the ESLint side with `node -p "require('typescript').version"`. If the resolved `tsc` is not 7, invoke `node node_modules/@typescript/native/bin/tsc --noEmit` from the package root instead.

The flat config entrypoint is:

```js
import naily from 'naily-eslint-config'

export default naily()
```

For a JavaScript/TypeScript project, put this entrypoint in `eslint.config.js` at the project root. Every `package.json` in the project must use ESM:

```json
{
  "type": "module"
}
```

For a library project, use this exact configuration:

```javascript
import naily from "naily-eslint-config"

export default naily({
  type: "lib",
})
```

`stylistic.indent` controls the JavaScript/TypeScript, JSON, YAML, TOML, and formatter-backed file types. Keep it at `2`; do not add a later config block that overrides indentation.

## Vite+ Integration

In a JS/TS project, do not add a `scripts` field to any `package.json`. Put the ESLint commands in the project's `vite.config.ts` instead:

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
      lint: 'eslint .',
      format: { command: 'eslint . --fix', cache: false },
      typecheck: 'vp exec tsc --noEmit',
    },
  },
})
```

Run them with `vp run lint`, `vp run format`, and `vp run typecheck`. Do not create or keep `lint`/`format`/`typecheck` package scripts, and do not use `vp lint`, `vp fmt`, or `vp check` as the project's lint/format path. See [the Vite+ toolchain reference](vite-plus-toolchain.md) for the full task and hook layout.

As of `naily-eslint-config` 0.2.0 and `@antfu/eslint-config` 9.5.1, the effective extension coverage is:

| Category | Extensions | Condition |
|---|---|---|
| JavaScript | `.js`, `.jsx`, `.mjs`, `.cjs` | Default |
| TypeScript | `.ts`, `.tsx`, `.mts`, `.cts`, `.d.ts` | TypeScript installed; type-aware rules use the nearest `tsconfig.json` |
| JSON | `.json`, `.json5`, `.jsonc` | Default |
| YAML | `.yml`, `.yaml` | Default |
| TOML | `.toml` | Default |
| Markdown | `.md` and JS/TS code fences inside it | Default |
| Vue | `.vue` | Vue packages installed, or enabled explicitly |
| Svelte | `.svelte`, `.svelte.js`, `.svelte.ts` | `svelte: true` |
| Astro | `.astro` and its `.ts` blocks | `astro: true` |
| CSS-like | `.css`, `.scss`, `.less`, `.pcss`, `.postcss` | `formatters` enabled |
| HTML | `.html`, `.htm` | `formatters` enabled |
| GraphQL | `.graphql`, `.gql` | `formatters` enabled |
| XML/SVG | `.xml`, `.svg` | `formatters` enabled with `@prettier/plugin-xml` in scope |

Enable formatters only for the file types that exist, and install the optional plugin the selected formatter needs. Prettier invoked through `eslint-plugin-format` is a formatter engine behind ESLint, not a standalone formatting tool. `.mdx`, `.txt`, and `.jsonl` have no default rule coverage.

## Disable Competing Formatters

- Remove standalone Prettier and Oxc/Oxfmt formatter invocations from `package.json` scripts, task runners, Git hooks, and CI. A `prettier` package remaining solely as an ESLint formatter dependency is acceptable.
- Remove Oxc lint/format from `vite.config.ts`, `vp staged`, tasks, hooks, and CI. Keep `check.lint` and `check.fmt` at `false`.
- Remove editor settings that enable Prettier, Oxc, or Oxfmt as the default formatter or add their format-on-save actions. The checked-in VS Code settings define the expected editor behavior; see [the settings asset](../assets/vscode-settings.json).
- `editor.codeActionsOnSave.source.fixAll.eslint` with `explicit` performs ESLint fixes on save. Keep `source.organizeImports` set to `never` so import sorting stays under ESLint's control.

## Check a Project

1. List the target file types actually present and map them with the table above.
2. Read the current ESLint config, Vite+ config, and package manifests. Detect the package manager from its lockfile and `packageManager` pin.
3. Confirm the root manifest lists `naily-eslint-config`, `eslint`, and `@antfu/eslint-config` as direct devDependencies, and that `node -p "require.resolve('eslint/package.json')"` and `node -p "require.resolve('@antfu/eslint-config/package.json')"` resolve inside the project root.
4. Inspect `.vscode/settings.json`, editor extensions, Vite+ tasks, hooks, and CI for competing formatter behavior.
5. For each expected file type, run a real ESLint check and use `eslint --print-config <representative-file>` to confirm the resolved rules come from `naily()`.
6. Confirm no `package.json` has a `scripts` field and that ESLint runs through `vp run`.
7. Confirm the TypeScript 6/7 split: root `typescript` is major 6, `@typescript/native` is an alias to major 7, and `pnpm exec tsc --version` reports 7.
8. Report missing dependencies, uncovered file types, editor overrides, ignored settings, and remaining competing formatters.

## Common Issues

- `projectService: true` is enabled by default for `.ts`/`.tsx`. Ensure those files belong to a discoverable `tsconfig.json`, or configure `typescript.parserOptions` explicitly.
- Do not set `typescript.tsconfigPath` or alias TypeScript 7 as `typescript`; that changes the compiler ESLint resolves and can break type-aware rules.
- VS Code reports that it cannot load the ESLint config, or format-on-save does nothing: `eslint` or `@antfu/eslint-config` is missing from the root devDependencies. pnpm does not hoist peers, so install both at the root and reload the editor window.
- The default ignored paths include `node_modules`, `dist`, lockfiles, `coverage`, `.next`, `.nuxt`, `CHANGELOG*.md`, `LICENSE*`, `*.min.*`, `__snapshots__`, `.agents`, and `**/.*/skills`.
