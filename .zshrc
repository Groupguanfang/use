# Zero's zsh setup.
#
# Copy or symlink this file to ~/.zshrc. Every optional block checks that its
# toolchain exists first, so a fresh machine can use the same file as-is.

# Keep PATH free of duplicates.
typeset -U path

# ---------------------------------------------------------------------------
# Powerlevel10k instant prompt. This must stay at the very top: anything that
# can ask for input (password prompts, confirmations) has to come before it.
# ---------------------------------------------------------------------------
if [[ -r "${XDG_CACHE_HOME:-$HOME/.cache}/p10k-instant-prompt-${(%):-%n}.zsh" ]]; then
  source "${XDG_CACHE_HOME:-$HOME/.cache}/p10k-instant-prompt-${(%):-%n}.zsh"
fi

# ---------------------------------------------------------------------------
# Oh My Zsh
# ---------------------------------------------------------------------------
export ZSH="${ZSH:-$HOME/.oh-my-zsh}"

# Powerlevel10k draws the prompt, so Oh My Zsh does not need a theme.
ZSH_THEME=""

# Custom plugins; clone them into $ZSH_CUSTOM/plugins before the first run:
#   git clone https://github.com/zsh-users/zsh-autosuggestions \
#     ${ZSH_CUSTOM:-$ZSH/custom}/plugins/zsh-autosuggestions
#   git clone https://github.com/zsh-users/zsh-syntax-highlighting \
#     ${ZSH_CUSTOM:-$ZSH/custom}/plugins/zsh-syntax-highlighting
plugins=(git zsh-syntax-highlighting zsh-autosuggestions)

[[ -r "$ZSH/oh-my-zsh.sh" ]] && source "$ZSH/oh-my-zsh.sh"

# ---------------------------------------------------------------------------
# Prompt
# ---------------------------------------------------------------------------
[[ -r "$HOME/powerlevel10k/powerlevel10k.zsh-theme" ]] \
  && source "$HOME/powerlevel10k/powerlevel10k.zsh-theme"
[[ -r "$HOME/.p10k.zsh" ]] && source "$HOME/.p10k.zsh"

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------
# Put a directory on PATH only when it exists and is not already there.
path_prepend() {
  [[ -d "$1" ]] || return 0
  case ":$PATH:" in
    *":$1:"*) ;;
    *) PATH="$1:$PATH" ;;
  esac
}

# Print the file a Node module resolves to.
resolve() {
  node -e 'console.log(require.resolve(process.argv[1]))' -- "$1"
}

# ---------------------------------------------------------------------------
# Node
# ---------------------------------------------------------------------------
path_prepend "$HOME/.nvmd/bin"      # nvmd, the desktop nvm
path_prepend "$HOME/.lmstudio/bin"  # LM Studio CLI

export PNPM_HOME="${PNPM_HOME:-$HOME/Library/pnpm}"
path_prepend "$PNPM_HOME/bin"

if [[ -o interactive ]] && command -v pnpm >/dev/null 2>&1; then
  source <(pnpm completion zsh)
fi

# Vite+ (https://viteplus.dev)
[[ -r "$HOME/.vite-plus/env" ]] && . "$HOME/.vite-plus/env"

# ---------------------------------------------------------------------------
# Rust
# ---------------------------------------------------------------------------
# llvm-sys 221 links LLVM 22; bump the prefix together with the crate version.
if [[ -d /opt/homebrew/opt/llvm@22 ]]; then
  export LLVM_SYS_221_PREFIX=/opt/homebrew/opt/llvm@22
  path_prepend "$LLVM_SYS_221_PREFIX/bin"
  export LDFLAGS="-L$LLVM_SYS_221_PREFIX/lib ${LDFLAGS:-}"
  export CPPFLAGS="-I$LLVM_SYS_221_PREFIX/include ${CPPFLAGS:-}"
fi

path_prepend "$HOME/Documents/Developer/apps/perry/target/release"

# ---------------------------------------------------------------------------
# HarmonyOS (DevEco Studio)
# ---------------------------------------------------------------------------
DEVECO_HOME="${DEVECO_HOME:-/Applications/DevEco-Studio.app/Contents}"
path_prepend "$DEVECO_HOME/sdk/default/openharmony/toolchains"
path_prepend "$DEVECO_HOME/tools/ohpm/bin"
path_prepend "$DEVECO_HOME/tools/hvigor/bin"

# ---------------------------------------------------------------------------
# MoonBit
# ---------------------------------------------------------------------------
path_prepend "$HOME/.moon/bin"

# ---------------------------------------------------------------------------
# Cangjie
# ---------------------------------------------------------------------------
# Source the newest installed toolchain instead of pinning a version.
cangjie_env=("$HOME"/Documents/Developer/cangjies/*/envsetup.sh(NOn))
(( $#cangjie_env )) && source "${cangjie_env[1]}"

# ---------------------------------------------------------------------------
# Tools
# ---------------------------------------------------------------------------
path_prepend "$HOME/.local/bin"

if command -v bat >/dev/null 2>&1; then
  alias cat='bat --paging=never'
fi

# ---------------------------------------------------------------------------
# Machine-local additions
# ---------------------------------------------------------------------------
# Keep secrets and installer-managed blocks (kiri, relay-connector, extra
# PATHs) in ~/.zshrc.local so this file stays shareable.
[[ -r "$HOME/.zshrc.local" ]] && source "$HOME/.zshrc.local"
