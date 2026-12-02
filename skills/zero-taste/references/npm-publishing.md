# npm Publishing Reference

Use this when a project publishes npm packages, has a Git repository, and targets the official npm registry at `registry.npmjs.org`. Private registries, mirrors, and internal Artifactory/Nexus setups use their own authentication and do not support npm trusted publishing; stop here and keep their existing flow.

## Trusted Publishing

Publish with OIDC trusted publishing. Do not create an `NPM_TOKEN` secret or put a token in the workflow environment.

Requirements:

- npm CLI 11.5.1 or later and Node 22.14.0 or later. Install a current npm in CI instead of relying on the runner default.
- A public GitHub repository and GitHub-hosted runners.
- `id-token: write` in the workflow permissions.

npm only exposes the trusted publisher settings for a package that already exists on the registry. Claim the name before enabling CI:

```bash
# either publish the first real version manually
npm publish --access public

# or reserve the name with a 0.0.0 stub
npx setup-trusted-publishing
```

Then open the package on npmjs.com, go to Settings → Trusted Publishing → Add GitHub Actions, and fill in:

- Organization or user, and repository name.
- Workflow filename, exactly as committed (for example `release.yml`). Renaming the workflow later breaks publishing until the setting is updated.
- Environment, only when the workflow declares one.

Delete any existing `NPM_TOKEN` repository secret. npm falls back to token authentication when one is present, which defeats trusted publishing and can produce confusing authorization errors.

## Changesets

Install Changesets at the workspace root and commit its configuration:

```bash
vp add -D @changesets/cli
vp exec changeset init
```

Keep `access` at `public` and `baseBranch` matching the release branch. Copy [the Changesets config asset](../assets/changeset-config.json) and adjust `baseBranch` when the repository does not release from `main`:

```json
{
  "changelog": "@changesets/cli/changelog",
  "commit": false,
  "fixed": [],
  "linked": [],
  "access": "public",
  "baseBranch": "main",
  "updateInternalDependencies": "patch",
  "ignore": []
}
```

Require a changeset for every user-facing change:

```bash
vp exec changeset
```

Versioning and publishing stay in Vite+ tasks, because no `package.json` may have a `scripts` field. Add to the root `vite.config.ts`:

```ts
import { defineConfig } from 'vite-plus'

export default defineConfig({
  run: {
    cache: true,
    tasks: {
      changeset: { command: 'vp exec changeset', cache: false },
      version: { command: 'vp exec changeset version', cache: false },
    },
  },
})
```

Private packages in a monorepo need an explicit policy. Use `"privatePackages": { "version": true, "tag": false }` when they should be versioned but never published, and list packages that must be skipped in `ignore`.

## Release Workflow

Add [the release workflow asset](../assets/release-workflow.yml) as `.github/workflows/release.yml`, or adapt [the naily-eslint-config workflow](https://github.com/Groupguanfang/eslint-config/blob/main/.github/workflows/release.yml). The important parts:

- `permissions: contents: write`, `pull-requests: write`, `id-token: write`.
- `voidzero-dev/setup-vp` installs Vite+, the Node.js version, and the package manager, caches project dependencies with `cache: true`, and runs `vp install` by default. Pin an exact release such as `v1.22.0`; the `v1` tag no longer receives updates. The action resolves the Vite+ version from the project's `vite-plus` dependency, so the CI toolchain matches the project. Keep the pin current with Dependabot or Renovate, which both update `uses:` entries.
- A step installs npm 11.12.1 or later so the CLI supports OIDC.
- Lint and build run through Vite+: `vp run lint` and `vp run build`. `setup-vp` puts `vp` on `PATH` for the rest of the job, including the `changesets/action` publish step, which executes its command directly without adding `node_modules/.bin`.
- `changesets/action@v1` opens the version PR and runs `vp exec changeset publish --provenance` when it merges.
- `commit` and `title` use `chore(release): release packages`, matching the repository commit style.

The workflow triggers on pushes to `main`. Merging the version PR is the release action; do not publish from a laptop after CI is configured.

GitHub must allow Actions to create pull requests. Check Settings → Actions → General → Workflow permissions; without it the version PR step fails.

Add `"repository"` to every published `package.json`, and make sure it points at the GitHub repository. Provenance verification fails when the manifest has no repository, or when it points at a different one.

## Verify

- `vp exec changeset status` reports the pending release, and `.changeset/config.json` is committed with the intended `access` and `baseBranch`.
- `@changesets/cli` is a root devDependency; `package.json` still has no `scripts`.
- The trusted publisher entry on npmjs.com matches the repository and the exact workflow filename.
- No `NPM_TOKEN` secret or token environment variable remains in the repository or workflow.
- The workflow declares `id-token: write` and publishes with `--provenance`.
- The first CI release shows a provenance attestation on the package page, and the published version matches the version PR.

## Common Issues

- `404` or `ENEEDAUTH` during publish: the package does not exist yet, or the trusted publisher entry names a different repository or workflow filename.
- OIDC is ignored and npm asks for a token: an `NPM_TOKEN` is still set, npm is older than 11.5.1, or `actions/setup-node` was given `registry-url`, which writes an `_authToken` placeholder into `.npmrc`. Omit `registry-url` for trusted publishing.
- Provenance upload fails: the repository is private, or `package.json` has no `repository` field.
- No version PR appears: the workflow lacks `pull-requests: write`, or the repository disallows Actions pull requests.
