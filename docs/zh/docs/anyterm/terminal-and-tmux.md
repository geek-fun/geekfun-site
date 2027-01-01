---
title: "AnyTerm 终端、本地 Shell 与 tmux 会话恢复"
description: "在基于 xterm.js 的完整终端中处理 SSH 与本地 WSL 会话，用 Shell 集成查看命令退出码，自定义字体与配色，并安全接回远端 tmux。"
outline: [2, 3]
---

# 终端与 tmux

AnyTerm 的每个终端窗格都是基于 `xterm.js` 的完整交互式 PTY 会话，完整支持全屏终端程序（`vim`、`neovim`、`htop`、`btop`、`less`、`man`）、真彩色、Tab 补全、输出搜索、每窗格独立命令草稿以及可自定义快捷键。

你可以在同一条全局标签栏和可拖拽分屏树里自由混排 SSH、本地终端、SFTP 文件和 RDP/VNC 桌面（如 `SSH + 文件`、`SSH + RDP`、`本地 + 远端`），交换位置、最大化或拆出独立窗口均不会中断现有连接。

## 本地终端与 Windows WSL

除了远端 SSH，点击 **新建会话** 即可打开本机 Shell，在同一套分屏里并排跑本地脚本、Git 命令或容器工具。在 Windows 上，AnyTerm 会自动发现已安装的 WSL 发行版，无需切换应用就能让 WSL 与线上 SSH 同屏对照。

## 通过 Shell 集成追踪每条命令

点击 SSH 终端中「查找」旁的 **会话活动**，可以清晰回看最近命令的耗时、退出码与输出摘要。

<DocsSteps>

### 选择该主机的 Shell 集成模式

打开 **会话活动 → 设置 → 本主机 Shell**。默认的 **自动** 模式会保留服务器原本的登录 Shell，并读取已有的 OSC 7、133、633 标记。若 **命令** 列表为空，可改选 **Bash 4.4+**、**Zsh**、**Fish** 或 **PowerShell 7+**（`pwsh`），然后新开一个普通 SSH 标签页。

### 展开命令块并点击路径跳转

运行检查命令后切到 **命令** 视图，选中当前窗格即可查看最近最多 100 条命令块及其耗时、退出码与裁剪输出。点击终端输出中识别到的 Unix 路径（如 `/tmp/build.log` 或 `./src/main.rs:21`），会直接在远端 SFTP 编辑器里打开对应文件。

<DocsFigure src="/anyterm/activity-zh.webp" :crop="[664, 228, 1152, 1044]" alt="会话活动里失败的健康检查" caption="命令块记录退出码与执行耗时。对失败命令点击「用 AI 分析」即可生成脱敏片段供你核对。" :width="2480" :height="1500" eager />

### 使用按主机隔离的历史补全建议

开启命令历史后，在已集成的提示符下输入至少两个可见字符，AnyTerm 会根据这台主机的高频与近期记录给出后缀建议。按 <kbd>Alt</kbd>+<kbd>→</kbd>（macOS 为 <kbd>Option</kbd>+<kbd>→</kbd>）或点击提示即可采纳，按 <kbd>Esc</kbd> 忽略。

</DocsSteps>

::: info 临时 Shell 钩子的边界说明
指定具体 Shell（**Bash 4.4+**、**Zsh**、**Fish** 或 **PowerShell 7+**）时会以临时钩子启动交互式非登录 Shell，绝不改写你的远端配置文件。也正因是非登录 Shell，仅写在 `.bash_profile`、`.zprofile` 或 Fish `status is-login` 里的 `PATH` 可能不会生效。若需完整登录环境请切回 **自动**；如希望完全关闭标记、历史建议与路径点击，可选择 **关闭**。
:::

## 终端显示定制与 AI CLI 交互体验

打开 **设置 → 终端设置**，按你的日常阅读与编程习惯微调终端表现：

- **字体与图标支持**：选用本机已安装的任意等宽字体（支持 Nerd Font / Powerline 补丁字体），实时预览字号与行距，改动立即生效且无需重连。
- **对比度与配色方案**：将最小对比度设为 `1` 可保留原始配色，调高数值则能显著改善暗色 ANSI 文本的可读性；导入的配色可在浅色与深色主题中分别选用。
- **Unicode 宽度模式**：新终端默认采用 Unicode 15 字素簇，保证中英文与 Emoji 对齐；遇到假设旧版单元格宽度的老程序时，可切到无字素簇的 Unicode 15 或 Unicode 6 后新开窗格。
- **输入实时高亮**：在 **会话活动 → 设置** 开启 **输入时高亮命令**，可在已识别提示符下自动区分命令与参数。
- **适配多行 AI CLI 输入**：在终端中使用 Claude Code、Codex CLI 或 Gemini CLI 且启用了括号粘贴模式时，按 <kbd>Shift</kbd>+<kbd>Enter</kbd> 即可换行而不误发送；复杂长命令可先切到 **命令模式** 编辑核对后再点 **插入**。

## 用 tmux 保护耗时构建与远程任务

普通 SSH 会话在断网后会随之结束。对于编译、数据迁移或运行在远端的编程智能体，建议放进 `tmux`：

1. 确认目标主机已安装 `tmux`。
2. 在 **会话活动 → tmux** 点击 **新建 tmux 会话**，或点击 **刷新** 后对已有会话点 **附着**（附着不会踢掉其他已连客户端）。
3. 使用默认快捷键时，按 <kbd>Ctrl</kbd>+<kbd>B</kbd> 再按 <kbd>D</kbd> 即可分离会话，让进程继续留在后台运行。

<DocsFigure src="/anyterm/tmux-zh.webp" :crop="[660, 410, 1160, 680]" alt="已分离的 build 会话" caption="断线重连后刷新远端 tmux 列表，点击「附着」即可回到原来的会话。" :width="2480" :height="1500" />

重新附着前，AnyTerm 会校验远端 tmux 服务端的 PID、会话 ID 与创建时间，绝不会在同名会话被替换时静默误连。遇到意外断网，只要未改动该主机的地址、路由或凭据，AnyTerm 会为存活的 tmux 标签自动重连一次。

## 重启后恢复工作区布局

再次启动 AnyTerm 时，可在 **主机** 顶部选择 **恢复并连接**，一键找回上次的标签栏、混合分屏树、分屏比例与焦点：

- **已验证的 tmux 会话**会自动重新附着。
- **普通 Shell** 会打开全新进程；如果记录到可信工作目录，会提供显式的 **返回目录** 按钮，绝不自动执行快照里的任意 Shell 文本。
- **安全边界**：本地布局快照不包含凭据、滚动历史、剪贴板、桌面画面以及生效中的 MCP 共享，被本地控制台接管而暂停的远程桌面也不会自动重连。若不需要，点 **放弃** 即可清除快照，或在 **会话活动 → 设置** 关闭启动恢复提示。

## 下一步

<DocsCardGrid :cols="2">
  <DocsCard
    title="SFTP 与文件编辑"
    description="在终端旁打开同步跟随目录的 SFTP 面板，安全修改远端配置文件。"
    href="/zh/docs/anyterm/sftp"
    icon="folder"
  />
  <DocsCard
    title="AI 助手"
    description="把失败的命令块脱敏发给自有模型，核对排查方向与建议命令。"
    href="/zh/docs/anyterm/assistant"
    icon="sparkles"
  />
</DocsCardGrid>
