---
title: "AnyTerm | 使用文档"
description: "AnyTerm 把 SSH 终端、SFTP 文件和远程桌面放在同一个窗口，适用于 macOS、Windows 和 Linux。准备好一台你获准使用的服务器和对应账号，就能开始。"
outline: [2, 3]
---

# AnyTerm 使用文档

AnyTerm 把 SSH 终端、SFTP 文件和远程桌面放在同一个窗口，适用于 macOS、Windows 和 Linux。准备好一台你获准使用的服务器和对应账号，就能开始。

一台机器只需保存一次。为不同账号或协议分别添加连接，再到「会话」中使用终端、文件面板和远程桌面。

<div class="docs-section-links">

- [安装与启动](/zh/docs/anyterm/installation)
- [首次 SSH 连接](/zh/docs/anyterm/first-ssh-connection)
- [凭据保险库](/zh/docs/anyterm/credential-vault)

</div>

<DocsFigure src="/anyterm/files-zh.webp" alt="同一台测试主机的 SSH 终端和 SFTP 分屏" caption="文件面板显示实际目标和 /srv/edge 的内容，旁边是同一连接的终端。" :width="2480" :height="1500" eager />

截图使用演示主机和样例数据。实际操作前，请核对自己的账号、环境和地址。

## 快速上手

- **[安装与启动](/zh/docs/anyterm/installation)** — 选择适合电脑的安装包，首次启动时设置本机凭据保险库。无需注册 GEEKFUN 账号。
- **[首次 SSH 连接](/zh/docs/anyterm/first-ssh-connection)** — 先向管理员取得主机地址、SSH 端口、用户名和可信的主机密钥指纹。确认有权使用这台机器。
- **[凭据保险库](/zh/docs/anyterm/credential-vault)** — 为密码、私钥和一次性验证码种子设置解锁策略。加密凭据保险库存放在当前设备。
- **[主机与跳板机](/zh/docs/anyterm/hosts-and-routes)** — 为一台机器保留多种登录方式。连接内网主机前，请先取得获准的网络路径或跳板机账号。

## 远程工作

- **[终端与 tmux](/zh/docs/anyterm/terminal-and-tmux)** — 通过 Shell 标记查看失败命令。如果预计会断网，可以在远程 tmux 会话中启动耗时的交互任务。
- **[SFTP 与文件编辑](/zh/docs/anyterm/sftp)** — 通过现有 SSH 连接浏览远程文件。上传或保存前，先确认 SFTP 面板实际连接的账号和目录。
- **[远程桌面](/zh/docs/anyterm/remote-desktop)** — 连接已启用的远程桌面服务。访问 Windows 会话常用 RDP，查看兼容设备上的共享屏幕可用 VNC。
- **[主机监控](/zh/docs/anyterm/monitoring)** — 对比多台 SSH 主机的负载，再选择其中一台查看趋势，无需为每台服务器都打开交互式终端。

## AI 与访问控制

- **[AI 助手](/zh/docs/anyterm/assistant)** — 让助手协助排查终端错误，由你选择发送给模型服务商的上下文。
- **[MCP 权限](/zh/docs/anyterm/mcp)** — 通过本地 MCP 桥接把一台测试主机授权给外部编程智能体。主机能力和终端输出共享分别授权。
- **[故障排查](/zh/docs/anyterm/troubleshooting)** — 从上一个成功的步骤开始排查。网络可达、通过认证和进入可用的 Shell 分别需要确认。

[下载 AnyTerm](/zh/download#anyterm) · [GitHub](https://github.com/geek-fun/AnyTerm)
