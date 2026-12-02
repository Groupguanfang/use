# Renovate Reference

Every project with dependency manifests and a GitHub repository gets `.github/renovate.json5`, copied from [the Renovate asset](../assets/renovate.json5). This applies to `package.json`, `Cargo.toml`, `go.mod`, Dockerfiles, and GitHub Actions; a repository without dependencies does not need it.

Use `.json5` rather than `.json` so the file can carry comments when a rule needs an explanation. Renovate reads it from `.github/`, the repository root, or `.renovaterc.json5`; keep it in `.github/`.

```json5
{
  "$schema": "https://docs.renovatebot.com/renovate-schema.json",
  "extends": ["config:recommended", "schedule:weekly", "group:allNonMajor"],
  "labels": ["dependencies"],
  "rangeStrategy": "bump",
  "packageRules": [
    {
      "matchDepTypes": ["peerDependencies"],
      "enabled": false
    }
  ],
  "ignoreDeps": ["node"],
  "postUpdateOptions": ["pnpmDedupe"],
  "dependencyDashboardTitle": "📦 Dependency Dashboard",
  "git-submodules": {
    "enabled": true
  },
  "cloneSubmodules": true
}
```

What each rule is for:

- `config:recommended` plus `schedule:weekly` keeps update noise to one batch per week.
- `group:allNonMajor` puts every non-major bump into a single PR. Majors stay separate so each one gets a real review.
- `rangeStrategy: bump` rewrites the version range instead of pinning the exact version.
- Peer dependencies stay untouched. A peer range is a compatibility contract; bumping it automatically can silently widen what the package claims to support.
- `node` is ignored because the Node version is pinned through Vite+ (`vp env`) and `packageManager`, not Renovate.
- `postUpdateOptions: ["pnpmDedupe"]` keeps the lockfile deduplicated after a bump.
- `git-submodules` plus `cloneSubmodules` let Renovate read submodule manifests.

The config only takes effect when the Renovate GitHub App is installed on the repository. If the Dependency Dashboard issue never appears, check the app installation before editing the config.

Keep `packageManager` and Node pins out of Renovate's scope. Update them with `vp env pin` so the lockfile and toolchain stay in sync.

## Verify

- `.github/renovate.json5` exists and parses as JSON5.
- The Dependency Dashboard issue titled `📦 Dependency Dashboard` appears after the app is enabled.
- A non-major batch arrives as one labeled PR, and peer dependency ranges are unchanged.
- Major updates appear as individual PRs rather than inside the grouped PR.
