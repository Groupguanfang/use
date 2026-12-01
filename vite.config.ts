import { defineConfig } from 'vite-plus'

export default defineConfig({
  check: {
    lint: false,
    fmt: false,
  },
  staged: {
    '*': 'sh -c "git diff --cached --check" --',
  },
  run: {
    cache: true,
    tasks: {
      commit: { command: 'vp exec git-cz', cache: false },
    },
  },
})
