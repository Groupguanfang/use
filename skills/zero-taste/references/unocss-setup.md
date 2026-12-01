# UnoCSS Setup Reference

Use UnoCSS only when the project does not already use Tailwind CSS. Inspect `package.json`, Vite/Nuxt config, `tailwind.config.*`, and CSS entry files for `tailwindcss` or `@import "tailwindcss"` before adding it.

If Tailwind is present, stop: do not add UnoCSS or a second utility CSS system. If a UI library does not require Tailwind and the project has no Tailwind dependency, UnoCSS is the default styling layer.

## Install

- **Vue/Vite** — install `unocss` and add `unocss/vite` to the Vite plugin list.
- **Nuxt** — install `@unocss/nuxt` and add it to `modules`.

Copy [the UnoCSS config asset](../assets/uno.config.ts) to the project root as `uno.config.ts`. The config intentionally has no shortcuts.

## Required Presets

```ts
import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetTypography,
  presetWind4,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

export default defineConfig({
  presets: [
    presetWind4(),
    presetAttributify(),
    presetIcons({
      scale: 1.2,
    }),
    presetTypography(),
  ],
  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
  ],
})
```

The exact preset names are `presetWind4`, `presetTypography`, `presetIcons`, and `presetAttributify`. Install an Iconify collection such as `@iconify-json/carbon` or `@iconify-json/lucide` only when the project uses those icons. If the project pins an older UnoCSS without `presetWind4`, upgrade instead of silently substituting `presetWind3`.

## Styling Policy

- Prefer utility classes directly in Vue templates.
- Do not add `shortcuts` by default. Extract one only when the same multi-class pattern repeats across components and the reuse is clear.
- Use `presetTypography` and the `prose` classes for article content.
- Keep global CSS limited to resets, CSS variables, and styles that utilities cannot express.
- If the project has no reset, add `@unocss/reset` rather than copying a large reset stylesheet.

## Verify

- The Vite/Nuxt build generates the utilities used in templates.
- No `tailwindcss` dependency or Tailwind import remains alongside UnoCSS.
- `presetWind4`, `presetTypography`, `presetIcons`, `presetAttributify`, `transformerDirectives`, and `transformerVariantGroup` are active.
- Article pages render with `prose` typography.
- No shortcut is added without repeated usage.
