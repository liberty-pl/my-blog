---
title: 我的 macOS 全栈与算法开发环境配置详解
description: 一份详尽的 MacBook Pro (Apple M2) 现役配置记录：硬件与系统、Homebrew 清单、Zsh 中文终端与 GNU 工具链、Catppuccin 美化、Neovim 算法竞赛环境、多语言工具链与常用软件。
date: 2026-11-28
updated: 2026-11-28
tags: [macOS, 工具, 效率, 开发环境]
---

每次重装系统或换设备都要重新折腾一遍开发环境，干脆把当前这台主力 MacBook Pro 的软硬件配置、终端调教、算法竞赛与多语言工具链完整记录下来——既是个人备份手册，也方便以后一键复现。

---

## 一、硬件与系统概览

| 项目 | 当前配置 |
| --- | --- |
| **机型** | MacBook Pro (`Mac14,7`) |
| **芯片** | Apple M2（8 核 CPU：4 性能核 + 4 能效核；10 核 GPU） |
| **架构** | `arm64`（Apple Silicon） |
| **内存** | 16 GB 统一内存 |
| **存储** | 512 GB SSD（APFS 容器约 461 GB） |
| **显示器** | 主屏分辨率 `4608 × 2592`（搭配 BetterDisplay 管理 HiDPI 与外接屏） |
| **操作系统** | macOS 27.0.1（Build `26A434`） |
| **默认 Shell** | Zsh 5.9（`arm64-apple-darwin`） |
| **包管理器** | Homebrew 7.0.16（`/opt/homebrew/bin/brew`） |

---

## 二、终端、字体与 Shell 调教

### 1. 终端模拟器与字体

主力终端按场景配合使用：

- **Ghostty** / **Kitty**：日常开发主力终端（GPU 加速，启动快、字体渲染清晰）
- **Otty**：带有 Shell Integration 集成的现代终端
- **Termius**：SSH 远程服务器管理
- **tmux 3.8**：多窗格会话复用

已安装的编程字体（全部位于 `~/Library/Fonts` 或通过 Homebrew Cask 安装）：

- **Maple Mono NF CN**（`font-maple-mono-nf-cn`）：带 Nerd Font 图标且中英文对齐的圆润等宽字体
- **FiraCode Nerd Font**（含 Mono / Propo / Retina 全字重）
- **Hack Nerd Font**（`font-hack-nerd-font`）
- **JetBrains Mono**（全字重 + 斜体）

### 2. Zsh 核心配置（`~/.zshrc`）

没有装厚重的 Oh My Zsh，而是直接用 **Homebrew 原生安装插件 + 轻量手写 `~/.zshrc`**，启动快且完全可控：

- **自动补全建议**：`zsh-autosuggestions`
- **命令语法高亮**：`zsh-syntax-highlighting`（必须在 `autosuggestions` 之后加载）
- **目录智能跳转**：`zoxide 0.10.0`（通过 `--cmd cd` 直接接管 `cd`，交互式筛选用 `cdi`）
- **终端提示符**：`Starship 1.27.0`
- **Node 版本管理**：`NVM`（`~/.nvm`）

常用效率别名与工具封装：

```zsh
# GCC 15 替代系统默认的 Apple Clang 软链（算法竞赛常用 GNU 扩展与 bits/stdc++.h）
alias gcc='gcc-15'
alias g++='g++-15'
alias cc='gcc-14'
alias c++='g++-15'

# 配置文件快速编辑
alias zconf='nvim ~/.zshrc'
alias gconf='nvim ~/.config/ghostty/config'

# Homebrew 快捷命令
alias bi='brew install'
alias bs='brew search'

# eza 替代 ls（树状一层展示 + 图标）
alias ls='eza -T -L 1 --icons'

# zoxide 直接替换 cd（交互式跳转用 cdi）
eval "$(zoxide init zsh --cmd cd)"
```

### 3. 中文终端环境与 GNU 工具优先

为了和 Linux 服务器/刷题环境行为保持一致，同时获得友好的中文命令行提示，在 `~/.zshrc` 末尾单独维护了一段 **macOS 中文终端 + GNU 工具覆盖** 配置：

```zsh
# 基础 UTF-8 与中文消息语言（不强设 LC_ALL，避免影响编译或排序脚本）
export LANG="zh_CN.UTF-8"
export LANGUAGE="zh_CN:zh"
export LC_MESSAGES="zh_CN.UTF-8"
export MANPATH="$HOME/.local/share/man:${MANPATH:-}"
alias cman='LANG=zh_CN.UTF-8 LC_MESSAGES=zh_CN.UTF-8 man'

# 用 Homebrew 安装的 GNU 工具覆盖 macOS 默认 BSD 工具
export PATH="$(brew --prefix gettext)/bin:$PATH"
export PATH="$(brew --prefix coreutils)/libexec/gnubin:$PATH"
export PATH="$(brew --prefix grep)/libexec/gnubin:$PATH"
export PATH="$(brew --prefix gnu-sed)/libexec/gnubin:$PATH"
export PATH="$(brew --prefix findutils)/libexec/gnubin:$PATH"
alias tar='gtar'
```

这样 `sed -i`、`grep -P`、`find`、`tar` 等命令都和 Linux 下完全一致，不再踩 BSD 参数差异的坑。

### 4. Starship 提示符（`~/.config/starship.toml`）

采用 **Catppuccin Mocha** 配色方案的 Powerline 胶囊多段式提示符，依次展示：

1. **系统图标 + 用户名**（`red` 背景）
2. **当前路径**（`peach` 背景）
3. **Git 分支与状态**（`yellow` 背景）
4. **当前项目语言版本**（`green` 背景，自动检测 C / Rust / Go / Node / Java / Python 等）
5. **Conda 环境**（`sapphire` 背景）
6. **当前时间**（`lavender` 背景）
7. **命令耗时 + 换行输入提示符**

### 5. tmux 配置（`~/.tmux.conf`）

同样统一为 **Catppuccin Mocha** 主题，并开启 Vi 键位与鼠标支持：

```tmux
set -g @plugin 'tmux-plugins/tpm'
set -g @plugin 'tmux-plugins/tmux-sensible'
set -g @plugin 'catppuccin/tmux'
set -g @catppuccin_flavor 'mocha'

set -g default-terminal 'tmux-256color'
set -g base-index 1
set -g pane-base-index 1
set -g renumber-windows on
set -g mouse on

# Vi 风格选择与复制
set-window-option -g mode-keys vi
bind-key -T copy-mode-vi v send-keys -X begin-selection
bind-key -T copy-mode-vi C-v send-keys -X rectangle-toggle
bind-key -T copy-mode-vi y send-keys -X copy-selection-and-cancel

run '~/.tmux/plugins/tpm/tpm'
```

### 6. 现代 CLI 效率套件

| 工具 | 版本 | 用途 |
| --- | --- | --- |
| `eza` | Homebrew | 现代 `ls` 替代，支持图标与树状目录 |
| `ripgrep` (`rg`) | 15.2.0 | 极速代码全文搜索 |
| `fd` | 10.5.2 | 现代 `find` 替代 |
| `fzf` | 0.75.0 | 模糊搜索（历史命令、文件、目录） |
| `zoxide` | 0.10.0 | 智能目录跳转 |
| `yazi` | Homebrew | 终端文件管理器（支持图片预览） |
| `fastfetch` | Homebrew | 系统信息面板展示 |
| `jq` | Homebrew | 命令行 JSON 处理 |
| `aria2` / `wget` | Homebrew | 多线程与命令行下载 |
| `gh` | 2.105.0 | GitHub 官方 CLI |
| `x-cmd` | Homebrew | 命令行增强工具集 |
| `opencc` | Homebrew | 简繁中文转换 |
| `typst` | Homebrew | 现代轻量排版引擎（替代 LaTeX 写文档） |

---

## 三、编辑器、IDE 与算法竞赛环境

### 1. Neovim 算法竞赛专用配置（`NVIM v0.12.6`）

独立维护在 GitHub 仓库 `liberty-pl/nvim-config` 中，基于 **LazyVim** 定制：

- **配色与界面**：Kanagawa 主题 + 中文快捷键提示
- **C/C++ 工具链**：`clangd` LSP + 自动格式化 + `bear`（生成 `compile_commands.json`）
- **竞赛工作流**：集成 **CompetiTest** 样例自动抓取与本地评测、独立比赛工作目录、代码模板（`~/.config/nvim/templates`）
- **代码分享**：集成 **CodeSnap** 代码截图
- **本地隔离**：通过 `~/.config/nvim/local.lua` 存放机器专属配置，不污染 Git 仓库

一键复现命令：

```bash
curl -fsSL https://raw.githubusercontent.com/liberty-pl/nvim-config/main/install.sh | bash -s -- --repo https://github.com/liberty-pl/nvim-config.git
```

配合桌面端的 **ICPC Workbench** 与浏览器扩展 **Competitive Companion**，刷题时可以一键拉取样例、本地对拍与测试。

### 2. GUI IDE 与编辑器

- **Visual Studio Code** (`1.147.0`)：全栈、前端、Markdown 与通用开发主力
- **IntelliJ IDEA**：Java 工程开发
- **Xcode (Beta)**：macOS / Apple 平台编译与系统 SDK
- **Sublime Text**：大文件秒开与轻量文本编辑
- **Typora**：所见即所得 Markdown 写作

### 3. AI 编程助手矩阵

命令行与桌面端多工具协同：

- **Antigravity**：主力 Agentic IDE 与自动化协作环境
- **Claude Code** (`2.1.311`) + **CC Switch**（配置/端点切换）
- **Codex CLI** (`0.172.0`) + **Codex App** + **CodexBar**
- **OpenCode** / **GitHub Copilot CLI**
- **ChatGPT** / **Google Gemini** 桌面端

---

## 四、编程语言、编译器与容器环境

### 1. 多语言工具链版本清单

| 语言 / 领域 | 当前版本 / 工具 | 备注 |
| --- | --- | --- |
| **C / C++** | Homebrew GCC 15 + Apple Clang 21 + LLVM | 搭配 `cmake 4.5.0`、`ninja`、`bear`、`qt` / `qt@5` |
| **JavaScript / TS** | Node.js `v25.8.1` + npm `11.11.0` + pnpm `12.21.0` | NVM 管理多版本，pnpm 为主力包管理器 |
| **Python** | Python `3.15.2`（及 `3.14`） + `uv 0.13.9` | `uv` 统一管理虚拟环境与依赖，极快 |
| **Rust** | `rustc 1.100.0` / `cargo 1.100.0` | Homebrew 安装 |
| **Go** | `go 1.27.4` (`darwin/arm64`) | Homebrew 安装 |
| **Java** | OpenJDK `21.0.13.1` | 已在 `.zshrc` 注入 `PATH` 与 `CPPFLAGS` |
| **Lua** | `lua` + `luajit` + `luarocks` | Neovim 插件生态与脚本 |
| **形式化验证** | `z3` | SMT 求解器 |
| **版本控制** | `git 2.56.1` + `gh 2.105.0` | GitHub 账号 `liberty-pl` |

### 2. 容器、Kubernetes 与跨设备同步

- **OrbStack** (`2.2.5`)：比 Docker Desktop 轻量得多的 macOS 容器与 Linux 虚拟机引擎，内置 `Docker 29.8.2` 与 `kubectl v1.33.9`
- **Syncthing**：通过 `brew services` 后台常驻运行，负责多设备间无中心化文件自动同步
- **LocalSend**：局域网跨平台免流量传文件

---

## 五、常用桌面软件分类清单

### 1. 系统增强与效率工具

- **Raycast**：全局启动器、剪贴板历史、快捷指令中心（替代系统 Spotlight）
- **Ice**（`jordanbaird-ice`）：菜单栏图标收纳与美化
- **BetterDisplay**：外接显示器 HiDPI、亮度与虚拟屏管理
- **DockDoor**：程序坞窗口预览与 `Alt+Tab` 增强
- **Mos**：外接鼠标平滑滚动与滚轮方向独立反转
- **Stats**：菜单栏实时硬件监控（CPU / 内存 / 网速 / 温度）
- **PixPin**：截图、贴图、OCR 与录屏
- **Keka**：全格式压缩/解压工具
- **AppCleaner**：软件彻底卸载与残留清理
- **QLMarkdown**：空格键 Quick Look 直接预览 Markdown 渲染效果
- **WeType（微信输入法）**：主力中文输入法
- **Bitwarden**：开源跨平台密码管理器
- **KeyCastr / KeyStats**：按键显示与键盘敲击统计

### 2. 知识管理与写作阅读

- **Obsidian**（+ Web Clipper）：主力双向链接知识库
- **Notion**（+ Notion Calendar）：项目协作、表格与日程管理
- **Craft**：精美文档编辑与分享
- **Zotero**：学术论文文献管理
- **Xmind**：思维导图
- **Calibre**：电子书管理与格式转换
- **Microsoft 365**（Word / Excel / PowerPoint / OneNote / Outlook）+ **WPS Office**

### 3. 浏览器与下载工具

- **主力浏览器**：Crest、Zen Browser
- **下载管理**：qBittorrent、Downie 4、NeatDownloadManager

### 4. 音乐、吉他与影音创作

- **乐器与编曲**：**Guitar Pro 8**（吉他谱练习）、**Logic Pro Creator Studio**（DAW 编曲录音）、**Piascore**（乐谱阅读）
- **音乐播放**：Spotify（搭配 `spicetify-cli` 自定义主题）、YesPlayMusic、Cider、网易云音乐、QQ 音乐
- **影音与录屏**：IINA（macOS 最好用的开源播放器）、OBS Studio、HandBrake（视频转码）

---

## 六、新机快速复现清单

如果换了新 Mac，按以下三步即可快速还原 90% 的核心环境：

### 1. 安装基础命令行工具与 Homebrew

```bash
xcode-select --install
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

### 2. 一键安装核心 CLI 与开发工具链

```bash
# Shell 美化与现代 CLI
brew install git gh starship zoxide eza fzf ripgrep fd yazi tmux fastfetch jq \
  zsh-autosuggestions zsh-syntax-highlighting

# GNU 工具链（兼容 Linux 脚本习惯）
brew install coreutils grep gnu-sed findutils gnu-tar gawk diffutils gettext

# 语言、编译器与排版
brew install gcc cmake ninja bear pnpm uv rust go openjdk@21 neovim tree-sitter-cli typst

# 后台同步与工具
brew install syncthing aria2 wget opencc spicetify-cli
brew services start syncthing
```

### 3. 一键安装主力 GUI 应用与字体

```bash
brew install --cask \
  font-maple-mono-nf-cn font-hack-nerd-font \
  ghostty kitty raycast orbstack visual-studio-code \
  obsidian notion craft xmind calibre \
  betterdisplay jordanbaird-ice dockdoor mos stats keka appcleaner qlmarkdown localsend \
  zen crest-browser iina obs spotify claude-code codex
```

最后同步 dotfiles（`~/.zshrc`、`~/.tmux.conf`、`~/.config/starship.toml`）并运行 Neovim 一键安装脚本，整套环境就能无缝复活。
