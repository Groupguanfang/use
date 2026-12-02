# use

[English](./README.md) | [简体中文](./README.zh-CN.md)

Stuff I've used across my digital world, and how I use and configure it, all in
one place.

Editors, language toolchains, linting and formatting, package managers, project
structure, commit conventions, deployment — whatever I use day to day is
recorded here. When I start a new project or put an agent to work, it can follow
this instead of me explaining it all over again. What's written down is what I
actually use.

## Device and Environment

- **Laptop** — MacBook Pro 16-inch, Apple M1 Max, 64 GB, macOS 27.0.1.
- **Microserver** — Lazycat (懒猫微服), where the self-hosted services I use
  daily live, including Magpie.
- **Shell** — zsh on Oh My Zsh with `git`, `zsh-autosuggestions`, and
  `zsh-syntax-highlighting`, plus Powerlevel10k with instant prompt.

## Router and Network

OpenWrt with LuCI, and Honk doing the split routing: geosite and geoip rules
decide what goes direct, what goes through a regional group, and what gets
blocked. The sanitized config is `config.dae` in the repo root; airport
subscriptions are removed, so fill in your own before applying.

`flclash-override.js` is the matching FlClash override script. It rebuilds the
proxy groups from the same template, adds the Lazycat client node, and applies
the DNS and TUN rules on the client side.
On macOS, WeChat and its helpers go direct with the default `strict` process
matching mode. The override disables IPv6 for both the FlClash core and DNS by
default. Set `enableIPv6` to `true` at the top of the script if you use IPv6.

> The routing structure is based on [qichiyuhub/rule](https://github.com/qichiyuhub/rule):
[the mihomo config](https://github.com/qichiyuhub/rule/blob/main/config/mihomo/config/config.yaml)
and [the honk config](https://github.com/qichiyuhub/rule/blob/main/config/honk/config.dae), thanks for the technique 🙏

```bash
scp config.dae root@<router>:/etc/honk/config.dae
ssh root@<router> 'honk-core reload --data-dir /etc/honk/data-vm'
```

## Shell

The root `.zshrc` and `.p10k.zsh` are the shareable versions of that setup:
Oh My Zsh, Powerlevel10k, pnpm, Vite+, and the language toolchains. Every block
checks whether its tool exists first, and machine-local additions belong in
`~/.zshrc.local` so this file stays portable.

```bash
# keep the old files around before linking
mv ~/.zshrc ~/.zshrc.bak
mv ~/.p10k.zsh ~/.p10k.zsh.bak
ln -s /path/to/use/.zshrc ~/.zshrc
ln -s /path/to/use/.p10k.zsh ~/.p10k.zsh
```

## Editor

- **Editor** — Cursor and Grok build.
- **Font** — [Maple Mono](https://font.subf.dev/).
- **Theme** — Monokai, the built-in theme in Cursor, Grok build, and VS Code.
- **Icon theme** — [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme).
- **Formatting and linting** — [`naily-eslint-config`](https://github.com/groupguanfang/eslint-config).

## Browser

The latest stable Chrome, with vertical tabs.

### Extensions

- **Lumno** — new tab page and homepage. [lumno.kubai.design](https://lumno.kubai.design/)
- **Material Icons for GitHub** — [material-extensions/material-icons-browser-extension](https://github.com/material-extensions/material-icons-browser-extension)
- **映间 MARGIN** — Bilibili skin. [jiuyang5354/bilibili-margin](https://github.com/jiuyang5354/bilibili-margin)

## Commits

This repo follows its own commit convention. Run `vp run commit` for the
interactive prompt, or just `git commit` and the hook opens it. On a fresh
clone, enable the hooks once with `vp hooks enable --hooks-dir hooks`.

## Skills

- `zero-taste` — project conventions: `naily-eslint-config` as the only
  linter/formatter, Vite+ task runner with pnpm, TypeScript 6 + 7 split,
  Vue/Nuxt + UnoCSS stack, Changesets releases with OIDC trusted publishing,
  two-space indentation, commitlint/commitizen, and rustfmt when Rust is
  present.

### Install

```bash
# install every skill in this repo
npx skills add Groupguanfang/use

# install a single skill
npx skills add Groupguanfang/use --skill zero-taste
```
