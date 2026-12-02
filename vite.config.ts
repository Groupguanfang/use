import { defineConfig } from 'vite-plus'

export default defineConfig({
  check: {
    lint: false,
    fmt: false,
  },
  staged: {
    '*.{js,jsx,ts,tsx,mjs,cjs,mts,cts,vue,svelte,astro,json,json5,jsonc,yml,yaml,toml,md,css,scss,less,pcss,postcss,html,htm,xml,svg,graphql,gql}': 'eslint --fix',
    '*': 'sh -c "git diff --cached --check && vp exec tsc --noEmit" --',
  },
  run: {
    cache: true,
    tasks: {
      commit: { command: 'vp exec git-cz', cache: false },
      lint: 'eslint .',
      format: { command: 'eslint . --fix', cache: false },
      typecheck: 'vp exec tsc --noEmit',
    },
  },
})
