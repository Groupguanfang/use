# Vue and Nuxt Reference

Choose the framework path before adding plugins:

- **Nuxt** — `nuxt.config.*` exists or `nuxt` is a dependency. Nuxt provides auto-imports, component registration, file-based routing, and layouts; do not duplicate them with Vue-only plugins.
- **Vue/Vite** — `vue` and `vite` are present without Nuxt. Add the plugin stack below.
- **Neither** — skip this reference.

Check for `vue-router`, Tailwind CSS, an existing UI library, i18n, color mode, PWA requirements, and article/blog routes before applying the optional pieces.

## Vue/Vite Stack

Install the plugins that match the project:

```bash
vp add -D unplugin-auto-import unplugin-vue-components vite-plugin-vue-layouts vue-macros unplugin-vue-markdown vite-plugin-pwa @intlify/unplugin-vue-i18n
vp add vue-i18n @vueuse/core
```

Use the following composition as the baseline:

```ts
import path from 'node:path'
import VueI18n from '@intlify/unplugin-vue-i18n/vite'
import Vue from '@vitejs/plugin-vue'
import Unocss from 'unocss/vite'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import Markdown from 'unplugin-vue-markdown/vite'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import Layouts from 'vite-plugin-vue-layouts'
import VueMacros from 'vue-macros/vite'
import { VueRouterAutoImports } from 'vue-router/unplugin'
import VueRouter from 'vue-router/vite'

export default defineConfig({
  plugins: [
    VueRouter({
      extensions: ['.vue', '.md'],
      dts: 'src/route-map.d.ts',
    }),
    VueMacros({
      plugins: {
        vue: Vue({
          include: [/\.vue$/, /\.md$/],
        }),
      },
    }),
    Layouts(),
    AutoImport({
      include: [/\.[jt]sx?$/, /\.vue$/, /\.vue\?vue/, /\.md$/],
      imports: [
        'vue',
        'vue-i18n',
        '@vueuse/core',
        VueRouterAutoImports,
      ],
      dts: 'src/auto-imports.d.ts',
      dirs: ['src/composables', 'src/stores'],
      vueTemplate: true,
    }),
    Components({
      extensions: ['vue', 'md'],
      include: [/\.vue$/, /\.vue\?vue/, /\.md$/],
      dts: 'src/components.d.ts',
    }),
    Unocss(),
    Markdown({
      wrapperClasses: 'prose prose-sm m-auto text-left',
      headEnabled: true,
    }),
    VitePWA({
      registerType: 'autoUpdate',
    }),
    VueI18n({
      runtimeOnly: true,
      compositionOnly: true,
      fullInstall: true,
      include: [path.resolve(import.meta.dirname, 'locales/**')],
    }),
  ],
})
```

Use Vue Router's own unplugin entrypoints (`vue-router/vite` and `vue-router/unplugin`) as Vitesse does. Do not add the separate `unplugin-vue-router` package unless the project already uses it. Add `vite-plugin-vue-layouts` and the router plugins only when `vue-router` is present.

For a Vue/Vite project without `vue-router`, remove the `VueRouter`, `VueRouterAutoImports`, and `Layouts` entries from the baseline; do not leave router-only imports in the config.

`unplugin-auto-import` should include `vue`, `vue-router`, `@vueuse/core`, and `vue-i18n` imports plus `src/composables` and `src/stores`. `unplugin-vue-components` should scan `src/components` and support `.vue` and `.md`. Keep the generated declaration files in the project and include them in TypeScript configuration.

## Nuxt Stack

Use Nuxt's built-in auto-imports, components, routing, and layouts. Do not add `unplugin-auto-import`, `unplugin-vue-components`, `vite-plugin-vue-layouts`, or Vue Router plugins to Nuxt.

Nuxt projects still need a Vite+ `vite.config.ts` for `run.tasks` and `staged` when the project does not already have one. Keep Nuxt configuration in `nuxt.config.ts`; use the Vite config only for Vite+ task wiring and run Nuxt commands through `vp run`.

Install the modules that apply:

```bash
vp add -D @vueuse/nuxt @nuxtjs/color-mode @nuxtjs/i18n @vite-pwa/nuxt @nuxt/content
```

Add `@unocss/nuxt` only when UnoCSS applies; see [the UnoCSS reference](unocss-setup.md). `@nuxt/content` is for blog or multi-article routes, not every Nuxt app.

## VueUse

Use `@vueuse/core` in Vue and `@vueuse/nuxt` in Nuxt. Before writing a custom composable, check whether VueUse already provides the behavior. Install the VueUse agent skills with:

```bash
npx skills add vueuse/skills
```

This installs an agent skill, not a project dependency; do not add it to `package.json`.

## Color Mode

Provide three states: `system`, `light`, and `dark`.

- **Nuxt** — use `@nuxtjs/color-mode`, with `preference: 'system'` and a light fallback.
- **Vue** — use VueUse's `useColorMode` with a persisted preference and an `auto`/system option. Cycle the three states in the UI rather than offering only a binary toggle.

## Internationalization

Default to Simplified Chinese (`zh-CN`) and English (`en`), with `zh-CN` as the default locale when the prompt does not specify otherwise.

- **Vue** — use `vue-i18n` with `@intlify/unplugin-vue-i18n/vite`. Put YAML message files in the project root `locales/` directory, for example `locales/zh-CN.yml` and `locales/en.yml`.
- **Nuxt** — use `@nuxtjs/i18n`. Keep YAML locale files in the module's `i18n/locales` directory unless the project already configures another `langDir`.

Use translation keys in templates and scripts instead of hardcoded user-facing text. The starter files in [the locale assets](../assets/locales) can be copied and extended.

## PWA

Add PWA support when the project can provide a valid manifest and icons:

- **Vue** — `vite-plugin-pwa` with `registerType: 'autoUpdate'`.
- **Nuxt** — `@vite-pwa/nuxt`.

Require at least 192px and 512px icons. If the project has no suitable icons, use existing brand assets or report the missing asset instead of inventing binary files.

## Content and Markdown

- **Nuxt blog or article detail pages** — use `@nuxt/content` and keep source documents under `content/`.
- **Vue blog or article detail pages** — use `unplugin-vue-markdown/vite`; markdown pages can live under `src/pages` and use the `prose` wrapper classes.

Do not add content tooling to a simple single-page app without article routes.

## Vue Macros

For Vue/Vite projects, add `vue-macros/vite` to the plugin list. For Nuxt, do not add it by default; confirm compatibility with the Nuxt compiler and the project's existing setup first.

## New Vue Projects

For a new Vue project, use the [Vitesse](https://github.com/antfu-collective/vitesse) structure and plugin composition as the baseline: `src/pages`, `src/layouts`, `src/components`, `src/composables`, `src/stores`, root `locales/`, and `uno.config.ts`.

Apply these zero-taste deltas:

- Replace Vitesse's ESLint configuration with `naily-eslint-config`.
- Remove Netlify and Docker deployment files.
- Move every `package.json` script into Vite+ `run.tasks`; do not keep a `scripts` field.
- Keep `vite-ssg` only when static generation is actually required.
- Keep the two-space indentation, commit, and hooks rules from the main skill.

## Verify

- `vp run --json` discovers the expected tasks.
- `vp run lint`, `vp run typecheck`, and `vp run build` succeed.
- Generated auto-import, component, and router declaration files exist and are type-checked.
- Vue Router pages and layouts resolve, and no router plugin was added to a project without `vue-router`.
- Theme controls cycle through system, light, and dark.
- Default locale is `zh-CN`, English resources load, and no user-facing copy is hardcoded.
- PWA manifest and service worker build successfully when PWA is enabled.
- Markdown article routes or Nuxt Content pages render.
