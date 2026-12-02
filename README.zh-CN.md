# use

[English](./README.md) | [简体中文](./README.zh-CN.md)

赛博世界里我用过的东西，该怎么用、怎么配，都在这儿了。

编辑器、语言工具链、lint 和格式化、包管理器、项目结构、提交规范、部署流程，
我平时怎么用的这里全记下了。开新项目或者让 agent 干活的时候照着来，懒得
每次重新交代一遍，写下来的，都是我自己实际在用的那套。

## 设备和环境

- **笔记本** —— MacBook Pro 16 英寸，M1 Max，64 GB 内存，macOS 27.0.1。
- **微服** —— 懒猫微服，平时用的自建服务都放在上面，包括 Magpie。
- **Shell** —— zsh + Oh My Zsh（`git`、`zsh-autosuggestions`、`zsh-syntax-highlighting`），
  再加 Powerlevel10k，开了 instant prompt。

## 路由器和网络

OpenWrt + LuCI，分流交给 Honk：geosite / geoip 规则决定哪些直连、哪些走哪个地区组、
哪些直接拦掉。脱敏后的配置就是根目录的 `config.dae`，机场订阅已经删掉，
用之前自己补上。

`flclash-override.js` 是对应的 FlClash 覆写脚本：用同一套模板重建代理组，
加上懒猫客户端，并在客户端侧配置 DNS 和 TUN 规则。
在 macOS 上，微信和它的辅助进程优先直连。进程匹配用默认的 `strict` 就行。
脚本默认关闭 FlClash 内核和 DNS 的 IPv6。需要 IPv6 的话，把脚本开头的 `enableIPv6` 改成 `true`。

> 分流结构参考了 [qichiyuhub/rule](https://github.com/qichiyuhub/rule)：
[mihomo 配置](https://github.com/qichiyuhub/rule/blob/main/config/mihomo/config/config.yaml)
和 [honk 配置](https://github.com/qichiyuhub/rule/blob/main/config/honk/config.dae)，感谢大佬的焚决🙏

```bash
scp config.dae root@<router>:/etc/honk/config.dae
ssh root@<router> 'honk-core reload --data-dir /etc/honk/data-vm'
```

## Shell

仓库根目录的 `.zshrc` 和 `.p10k.zsh` 就是这套配置的可分享版本：Oh My Zsh、
Powerlevel10k、pnpm、Vite+，以及各语言工具链。每一段都会先判断工具在不在，
机器相关的东西放 `~/.zshrc.local`，这样这份文件可以一直保持通用。

```bash
# 先备份原来的
mv ~/.zshrc ~/.zshrc.bak
mv ~/.p10k.zsh ~/.p10k.zsh.bak
ln -s /path/to/use/.zshrc ~/.zshrc
ln -s /path/to/use/.p10k.zsh ~/.p10k.zsh
```

## 编辑器

- **编辑器** —— Cursor 和 Grok build。
- **字体** —— [Maple Mono](https://font.subf.dev/)。
- **主题** —— Monokai，Cursor / Grok build / VS Code 自带的那套。
- **图标主题** —— [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme)。
- **格式化和 lint** —— [`naily-eslint-config`](https://github.com/groupguanfang/eslint-config)。

## 浏览器

最新版 Chrome，使用垂直标签页。

### 浏览器扩展

- **Lumno** —— 新标签页和主页。[lumno.kubai.design](https://lumno.kubai.design/)
- **Material Icons for GitHub** —— [material-extensions/material-icons-browser-extension](https://github.com/material-extensions/material-icons-browser-extension)
- **映间 MARGIN** —— B 站皮肤。[jiuyang5354/bilibili-margin](https://github.com/jiuyang5354/bilibili-margin)

## 提交

这个仓库自己也按这套提交规范走。交互式提交用 `vp run commit`，或者直接
`git commit`，hook 会帮你打开同样的提示。新克隆的仓库先跑一次
`vp hooks enable --hooks-dir hooks` 启用 hook。

## 技能

- `zero-taste` —— 项目规范。lint 和格式化只走 `naily-eslint-config`；JS/TS 项目用 Vite+ 跑任务，
  包管理器用 pnpm；TypeScript 6 留给 ESLint，类型检查用 TypeScript 7；Vue/Nuxt 配 UnoCSS 那一套；
  发 npm 包用 Changesets 加 OIDC trusted publishing；缩进统一两个空格；提交用 commitlint 和
  commitizen；有 Rust 就上 rustfmt。

### 安装

```bash
# 安装仓库里的全部 skill
npx skills add Groupguanfang/use

# 只装某一个
npx skills add Groupguanfang/use --skill zero-taste
```
