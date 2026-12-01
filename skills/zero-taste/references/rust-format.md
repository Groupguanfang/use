# Rust Format Reference

Use this for Rust-first projects. A Rust project may also use Vite+ as its task runner; that does not make it a JS/TS project and does not require `naily-eslint-config`.

Rust formatting belongs to `rustfmt`, invoked through Cargo. Find the effective boundary before making changes: a workspace root `Cargo.toml` with `[workspace]` owns its members, while a `Cargo.toml` outside that workspace is independent. A nested `Cargo.toml` may still belong to a parent workspace; check `[workspace]` membership before running a separate formatter.

The project taste requires two-space indentation. Copy [the rustfmt asset](../assets/rustfmt.toml) to the workspace root as `rustfmt.toml`; if one already exists, set `hard_tabs = false` and `tab_spaces = 2` without removing unrelated options.

From each effective workspace root:

```bash
cargo fmt --all -- --check
```

In apply mode, format the same scope with:

```bash
cargo fmt --all
```

Run these commands only when `cargo` and `rustfmt` are available. If either is missing, report the missing tool and stop; do not approximate rustfmt formatting by hand or use it on non-Rust files.

## Vite+ Integration

For a Rust project that uses Vite+, keep `package.json` free of `scripts` and expose the Cargo commands through `run.tasks`:

```ts
import { defineConfig } from 'vite-plus'

export default defineConfig({
  run: {
    cache: true,
    tasks: {
      'rust:fmt': { command: 'cargo fmt --all', cache: false },
      'rust:fmt-check': { command: 'cargo fmt --all -- --check', cache: false },
    },
  },
  staged: {
    '*.rs': 'sh -c "cargo fmt --all -- --check"',
  },
})
```

The `sh -c` wrapper ignores the file paths that `vp staged` appends. For a repository containing multiple Cargo workspaces, use a wrapper that maps each staged `.rs` file to its owning workspace instead of running `--all` from the repository root.

## Checklist

- Confirm `rustfmt` is installed for the project's toolchain. A pinned toolchain or `rust-toolchain.toml` may require `rustup component add rustfmt`.
- Keep `rustfmt.toml` or `.rustfmt.toml` in place and ensure it sets `tab_spaces = 2` and `hard_tabs = false`.
- Ensure generated code and vendor directories are not treated as source to reformat.
- Add the check command to an existing CI job when one exists, using the same workspace scope. Do not invent a CI system for a project that has none.
- In a Vite+ project, run the check through `vp run rust:fmt-check` and include it in the root `vp staged` configuration.
- In check mode, report the exact command and any diffs without rewriting source files.
