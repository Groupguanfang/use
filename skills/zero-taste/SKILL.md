---
name: zero-taste
description: Apply or check the user's project conventions with Vite+ and pnpm for JS/TS projects, TypeScript 6 for ESLint plus TypeScript 7 for tsc --noEmit, naily-eslint-config as the only ESLint-based lint/format tool, Vue/Nuxt auto-imports, VueUse, color mode, i18n, PWA, content, UnoCSS, Changesets npm releases with OIDC trusted publishing, weekly Renovate dependency updates, two-space indentation, interactive commitlint/commitizen commits, optional rustfmt, a checked-in VS Code settings file, and vp staged hooks under hooks/. Use when setting up or auditing zero-taste; say "check zero-taste" for a report-only pass.
metadata:
  short-description: Apply Vite+ and ESLint project conventions
---

# Zero Taste

Treat `naily-eslint-config` as the only linter and formatter for ESLint-supported files, and `cargo fmt` as the Rust formatter. Disable standalone Prettier and Oxc/Oxfmt formatting. Keep the VS Code configuration in the repository so every contributor gets the same behavior.

JavaScript/TypeScript projects use Vite+ as the task runner, latest stable pnpm as the package manager, and ESM package manifests. As soon as a project has JS/TS files in scope for ESLint, install both TypeScript 6 and TypeScript 7: ESLint resolves TypeScript 6, while `tsc --noEmit` uses TypeScript 7. Non-JS/TS projects may also adopt Vite+; in that case use Vite+ only as the task runner and keep their native language tooling authoritative.

Git commits use commitlint and commitizen. `vp run commit` is the interactive entrypoint, and `git commit` opens the same prompt through the repository hooks.

Every file uses two-space indentation. Enforce it in the editor, in ESLint-managed files, and in Rust formatting; do not rely on a single formatter's default.

For Vue and Nuxt projects, prefer the framework-native stack in [the Vue/Nuxt reference](references/vue-nuxt.md) and use [the UnoCSS reference](references/unocss-setup.md) only when the project does not already use Tailwind CSS.

Run the request in one of two modes:

- **Check** — when the user says "check zero-taste" or asks whether a project complies, report every gap and make no file changes.
- **Apply** — when the user asks to set up, fix, or initialize, make the smallest required changes and then verify them.

## Inspect the Project

- Find the project root and any nested independent projects. A Cargo workspace or a `package.json` with its own formatter configuration is an independent project.
- Determine the project's primary language. Treat a Rust or other non-JS/TS project as non-JS/TS even when it has a `vite.config.ts` or a tooling-only `package.json`.
- Enumerate relevant source files, ignoring generated and dependency directories. Use the detection table in [the ESLint format reference](references/eslint-format.md).
- Find `Cargo.toml`, `rustfmt.toml`, or `.rustfmt.toml` anywhere in the project. Any Rust source implies the Rust rules in [the Rust format reference](references/rust-format.md).
- Find existing Vite+, ESLint, Prettier, Oxc/Oxfmt, VS Code, hook, and CI configuration. Read the current configuration before changing it; preserve unrelated settings.
- Find existing commitlint, commitizen, `.czrc`, `commitlint.config.*`, and Git hook configuration. Note whether interactive commit tooling already exists.
- Find `.editorconfig`, VS Code indentation settings, ESLint `stylistic.indent`, and `rustfmt.toml`. Note any language-specific override that changes indentation.
- Determine whether the project is Nuxt, Vue/Vite, or neither. Note Vue Router, existing UI library, Tailwind CSS, i18n, color mode, PWA, content/blog routes, and VueUse usage.
- Find every `package.json` that belongs to the project, including workspace packages. Note its package manager, `type`, `packageManager`, and whether it has a `scripts` field.
- Determine whether any package is published to `registry.npmjs.org`, whether the repository is public, and whether `.changeset/`, a release workflow, or an `NPM_TOKEN` secret already exists.
- Find existing Renovate configuration in `.github/renovate.json5`, `renovate.json`, or `.renovaterc*`, and check whether the project actually has dependency manifests.
- Check whether JS/TS files are in scope for ESLint, including `vite.config.ts` when it is linted. Note the installed `typescript` version, any `@typescript/native` alias, and whether `eslint`, `@antfu/eslint-config`, and `naily-eslint-config` are direct root dependencies.
- For a JavaScript/TypeScript project, determine whether it is an application or a library. A library publishes reusable source or packages; an application produces a deployable product. Ask the user when the intended type is unclear.

## Apply the Rules

- For every JavaScript/TypeScript project, use Vite+ for the toolchain. Resolve the latest stable pnpm at setup time with `vp env pin pnpm@latest --target package-manager`, commit the resulting `packageManager` pin and `pnpm-lock.yaml`, and keep the root workspace on pnpm.
- For every JavaScript/TypeScript project, create or migrate `eslint.config.js` at the project root. Every `package.json` in the project must set `"type": "module"` so the config and source use ESM, and must omit the `scripts` field entirely. In check mode, report any package manifest missing that field or containing `scripts`.
- For Vue/Vite projects, add `unplugin-auto-import`, `unplugin-vue-components`, and `vite-plugin-vue-layouts`; add `vue-router/vite` plus `vue-router/unplugin` only when the project uses `vue-router`. Add `vue-macros/vite`, `@vueuse/core`, Vue i18n, color mode, PWA, and Markdown plugins as described in [the Vue/Nuxt reference](references/vue-nuxt.md).
- For Nuxt projects, use Nuxt's built-in auto-imports, components, file routing, and layouts. Add `@vueuse/nuxt`, `@nuxtjs/color-mode`, `@nuxtjs/i18n`, `@vite-pwa/nuxt`, `@nuxt/content` for article routes, and `@unocss/nuxt` when UnoCSS applies; do not add the Vue-only unplugin/router/layout packages.
- Use VueUse composables instead of custom implementations where an existing composable fits. Install the VueUse agent skills with `npx skills add vueuse/skills`; this is not a project dependency.
- Default i18n to `zh-CN` and `en`. Vue projects use root `locales/*.yml` with `vue-i18n` and `@intlify/unplugin-vue-i18n/vite`; Nuxt projects use `@nuxtjs/i18n` with YAML locale files.
- Add UnoCSS only when the project does not already use Tailwind CSS. Use the presets, transformers, and inline-class policy in [the UnoCSS reference](references/unocss-setup.md).
- For every project with JS/TS files in scope for ESLint, install both TypeScript majors: `typescript@6` as the normal `typescript` dependency for ESLint and `@typescript/native@npm:typescript@7` as an alias for the TypeScript 7 `tsc` binary. Do not alias TypeScript 7 as `typescript`; `@typescript-eslint` must resolve TypeScript 6.
- For ESLint-supported files, install `naily-eslint-config` with the project's package manager and use `naily({ stylistic: { indent: 2 } })` in `eslint.config.js`. Install the latest `eslint` and `@antfu/eslint-config` as direct devDependencies of the root package at the same time: pnpm does not hoist peers, so without them the VS Code ESLint extension cannot load the config or run save-time fixes. In a library project, configure it as `naily({ type: "lib", stylistic: { indent: 2 } })` using the exact syntax in [the ESLint format reference](references/eslint-format.md). If an ESLint config already exists, migrate it rather than adding a competing config.
- For JS/TS projects, define every runnable task in `vite.config.ts` under `run.tasks`, set `run.cache: true` at the workspace root, and use `vp run <task>` (or `vp run <package>#<task>`) as the entrypoint. Do not recreate removed `package.json` scripts.
- For Vite+ projects with JS/TS files in scope for ESLint, add a `typecheck` task that runs `vp exec tsc --noEmit` and add the same check to the root `vp staged` configuration. Use a shell wrapper so lint-staged's appended file paths do not override `tsconfig.json`.
- Disable Oxlint and Oxfmt: set `check.lint: false` and `check.fmt: false`, do not add Oxc config or invoke `vp lint`, `vp fmt`, or `vp check` for lint/format, and disable the Oxc extension's lint and format features in VS Code.
- Disable standalone Prettier and Oxc/Oxfmt formatting: remove their formatter commands and save actions from project tasks, hooks, CI, and editor settings. Tooling that shells out to Prettier from ESLint is allowed when the ESLint reference calls for it.
- Create or update `.vscode/settings.json` from [the checked-in settings asset](assets/vscode-settings.json). Merge its keys; do not replace unrelated settings. Resolve any later or language-specific setting that overrides `prettier.enable`, `editor.formatOnSave`, `editor.codeActionsOnSave`, `eslint.rules.customizations`, or `eslint.validate`.
- Add or update the root `.editorconfig` from [the EditorConfig asset](assets/.editorconfig) so every file type gets `indent_style = space`, `indent_size = 2`, and `tab_width = 2`.
- In the VS Code settings, keep `editor.tabSize` at `2`, `editor.insertSpaces` at `true`, and `editor.detectIndentation` at `false`; remove or resolve language-specific overrides that change them.
- In a Git repository, verify `.vscode/settings.json` is tracked or explicitly staged. An ignored settings file does not satisfy the project requirement.
- Configure `vp staged` in the root `vite.config.ts`, add a committed `hooks/pre-commit` that runs `vp staged`, and run `vp hooks enable --hooks-dir hooks` from the Git root. Commit `hooks/pre-commit` and ignore the generated `hooks/_/`. Never create a `vite-hooks` or `.vite-hooks` directory.
- Do not add a `setup:hooks` task or any equivalent package script. Document the one-time `vp hooks enable --hooks-dir hooks` command for fresh clones instead.
- For every Git project with a package manifest, install commitlint and commitizen, copy [the commitlint asset](assets/commitlint.config.ts) to the repository root, set `config.commitizen.path` to `@commitlint/cz-commitlint`, and add a non-cached `commit` task running `vp exec git-cz`. Do not add a `scripts.commit` entry.
- Add committed `hooks/commit-msg` and `hooks/prepare-commit-msg` scripts. `commit-msg` runs `vp exec commitlint --edit "$1"`; `prepare-commit-msg` runs `exec < /dev/tty && vp exec git-cz --hook || true`. Keep them executable and document that `vp run commit` is the interactive entrypoint. Use [the commit conventions reference](references/commit-conventions.md) for the exact layout and verification.
- For a repository that publishes npm packages to `registry.npmjs.org`, configure OIDC trusted publishing before the first CI release, install `@changesets/cli` at the root, commit `.changeset/config.json`, and add `.github/workflows/release.yml` built on `voidzero-dev/setup-vp`. Claim the package name first, since npm only exposes trusted publisher settings for a package that already exists. Publish with `vp exec changeset publish --provenance`; never add an `NPM_TOKEN` secret. Follow [the npm publishing reference](references/npm-publishing.md).
- For any project with dependency manifests and a GitHub repository, add `.github/renovate.json5` from [the Renovate asset](assets/renovate.json5). It schedules weekly grouped non-major updates, bumps ranges, leaves peer dependencies alone, ignores `node`, and dedupes pnpm. Do not add Renovate to a repository with no dependencies. Follow [the Renovate reference](references/renovate.md).
- For a non-JS/TS project that uses Vite+, use the same Vite+ task, pnpm pin, `run.cache`, and hook rules, but keep its native lint/format tooling. Do not install `naily-eslint-config`, TypeScript 6/7, or create `eslint.config.js` unless the project also has JS/TS source that should be linted.
- For Rust crates or workspaces, configure and run `cargo fmt` as described in [the Rust format reference](references/rust-format.md). Do not use rustfmt as a whole-repository formatter; scope it to Cargo packages.
- Add or update `rustfmt.toml` from [the rustfmt asset](assets/rustfmt.toml) with `hard_tabs = false` and `tab_spaces = 2` before running `cargo fmt`.
- Read [the Vite+ toolchain reference](references/vite-plus-toolchain.md) for the concrete task, cache, pnpm, and Git hook setup before editing a Vite+ project.
- For a new Vue project, use the Vitesse structure and plugin composition as the baseline, then replace its ESLint config with `naily-eslint-config`, remove Netlify and Docker files, and move its scripts into Vite+ `run.tasks`.

## Verify

- Run the project's ESLint validation across the files that exist. Check that representative files of each detected type resolve to a config containing `naily-eslint-config` rules; use `eslint --print-config` when a rule match is uncertain.
- Confirm every JavaScript/TypeScript project has `eslint.config.js` at its root, the root manifest lists `naily-eslint-config`, `eslint`, and `@antfu/eslint-config`, every `package.json` has `"type": "module"` and no `scripts` field, and a library uses the exact `type: "lib"` configuration with `stylistic: { indent: 2 }`.
- Confirm `pnpm exec tsc --version` reports TypeScript 7 while the root `typescript` dependency resolves to TypeScript 6. Run `tsc --noEmit` and confirm both the `vp run typecheck` task and `vp staged` include it.
- Confirm the project uses the latest stable pnpm pin and that `vp run --json` discovers the expected tasks for the root and every subpackage.
- Confirm `run.cache: true` is set at the workspace root, `check.lint` and `check.fmt` are `false`, and no Oxlint/Oxfmt task or command remains.
- Confirm `hooks/pre-commit` exists and runs `vp staged`, `core.hooksPath` points at `hooks/_`, and no `vite-hooks` or `.vite-hooks` directory or `setup:hooks` task exists.
- Confirm `commitlint.config.ts`, `config.commitizen.path`, and the `commit-msg`/`prepare-commit-msg` hooks exist; `vp run commit` opens the interactive prompt and invalid commit messages are rejected.
- Confirm npm-published packages have a matching trusted publisher entry, no `NPM_TOKEN`, a committed `.changeset/config.json`, and a release workflow with `id-token: write` that publishes with `--provenance`.
- Confirm projects with dependencies have a valid `.github/renovate.json5` and that the Dependency Dashboard appears once the Renovate app is enabled.
- Confirm `.editorconfig` sets two-space indentation for all files, VS Code has `editor.tabSize: 2` without overrides, ESLint resolves indent 2 for representative files, and `rustfmt.toml` sets `tab_spaces = 2` where Rust exists.
- Confirm Vue/Nuxt auto-imports, generated declaration files, router/layout wiring, VueUse usage, color mode, i18n, PWA, content routes, and UnoCSS match the selected framework path.
- Confirm no standalone Prettier or Oxc/Oxfmt formatting command, save action, or CI step remains.
- Confirm the VS Code settings contain every required key and that Git tracks or stages the file when a repository exists.
- Run `cargo fmt --all -- --check` from every Cargo workspace and independently from any nested crate. In check mode, report failures without rewriting source files.
- Report what was verified and any unmet requirement. Do not claim success from configuration presence alone.
