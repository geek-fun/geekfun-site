---
title: "AnyTerm | 终端与 tmux"
description: "通过 Shell 标记查看失败命令。如果预计会断网，可以在远程 tmux 会话中启动耗时的交互任务。"
outline: [2, 3]
---

# 终端与 tmux

通过 Shell 标记查看失败命令。如果预计会断网，可以在远程 tmux 会话中启动耗时的交互任务。

## 检查命令执行结果

1. 在 SSH 窗格打开 **会话活动 → 设置**。「自动」读取已有的 Shell 标记。命令列表为空时，选择 Bash 4.4+、Zsh 或 Fish，再新开一个普通 SSH 标签。
2. 运行一次检查，打开「命令」。选中实际执行命令的窗格，查看输出片段，以及 Shell 提供的执行耗时和退出码。
3. 开启历史记录后，在已集成的提示符下输入至少两个可见字符。按 Alt + 方向右键接受建议，macOS 使用 Option + 方向右键。按 Esc 忽略。

<DocsFigure src="/anyterm/activity-zh.webp" :crop="[664, 228, 1152, 1044]" alt="会话活动里失败的健康检查" caption="检查命令返回了退出码 1。把输出交给助手前，可以先查看内容。" :width="2480" :height="1500" eager />

## 断线后接回 tmux

确保远端已安装 tmux。在 **会话活动 → tmux** 中新建会话，再启动构建或编程智能体。使用默认快捷键时先按 Ctrl+B，再按 D，即可离开会话。重新连接后刷新列表，选择原会话并附着。

<DocsFigure src="/anyterm/tmux-zh.webp" :crop="[660, 410, 1160, 680]" alt="已分离的 build 会话" caption="选择 build 右侧的「附着」，回到断线前的 tmux 会话。" :width="2480" :height="1500" />

「恢复并连接」可以重新打开布局，普通 Shell 会从新进程开始。服务器重启也可能结束 tmux。临时集成影响 Shell 行为时，切回「自动」并重新打开终端。

## 相关指南

<div class="docs-section-links">

- [SFTP 与文件编辑](/zh/docs/anyterm/sftp)
- [AI 助手](/zh/docs/anyterm/assistant)

</div>
