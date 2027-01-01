---
title: "AnyTerm 文档 | SSH、SFTP、远程桌面与 MCP 指南"
description: "AnyTerm v0.1.0 完整使用文档（macOS、Windows、Linux）：安装原生客户端、配置本地加密凭据保险库、连接 SSH/SFTP/RDP/VNC，并安全管控 AI 智能体访问。"
outline: [2, 3]
---

# AnyTerm 文档

AnyTerm 是基于 Rust 与 Tauri 打造的原生开源远程工作区，支持 macOS、Windows 和 Linux。它将 SSH 终端、本地 Shell（含 Windows WSL）、SFTP 文件编辑、RDP/VNC 远程桌面、主机监控、本地加密凭据保险库以及可控的 AI 智能体审批整合在同一个桌面窗口中。

AnyTerm 以 Apache 2.0 协议开源，当前发布的全部能力均可在本地直接使用，无需注册 GEEKFUN 账号、无需订阅，也不上报任何遥测数据。

## 先认识四个核心概念

在添加第一台服务器之前，了解工作区里四个基本对象之间的关系，后续管理多账号和复杂路由会事半功倍：

| 概念 | 负责保存什么 | 存放位置 |
| --- | --- | --- |
| **主机（Host）** | 一台逻辑机器的名称、地址、识别到的操作系统、环境标签与自定义标签。 | 本地 SQLite（`anyterm.db`） |
| **连接（Connection）** | 挂在这台主机下的具体账号与协议：多个 SSH 账号、跳板路由、端口转发、RDP 或 VNC 配置。 | 归属某台主机，一台主机可挂多条连接 |
| **钥匙串（Keychain）** | 可复用的命名凭据：密码、SSH 私钥、私钥口令与 TOTP/HOTP 种子。 | 加密存放在本地 Stronghold 保险库（`vault.snap`） |
| **会话（Session）** | 正在运行的标签页或分屏窗格（SSH 终端、本地终端、SFTP 文件、RDP/VNC 桌面）。 | 驻留内存，重启可按需恢复布局且绝不重放命令 |

<DocsFigure src="/anyterm/files-zh.webp" alt="Edge API 的 SSH 终端与 SFTP 分屏" caption="同一台主机可以并排打开 SSH 终端、SFTP 文件目录与远程桌面，自由拖拽分屏。" :width="2480" :height="1500" eager />

文档截图均使用演示主机与样例目录。在真实环境中执行命令或保存文件前，请始终核对窗口顶部显示的实际账号、环境标识与主机地址。

## 快速上手

先完成原生安装包安装、初始化本地保险库，再跑通你的第一条 SSH 连接。

<DocsCardGrid :cols="2">
  <DocsCard
    title="安装与启动"
    description="获取已签名公证的 macOS 通用包、Windows x64 或 Linux 安装包，了解按需开启的签名更新。"
    href="/zh/docs/anyterm/installation"
    icon="download"
  />
  <DocsCard
    title="首次 SSH 连接"
    description="创建主机，选用密码、私钥、SSH Agent 或一次性验证码登录，核对主机指纹并确认远端身份。"
    href="/zh/docs/anyterm/first-ssh-connection"
    icon="terminal"
  />
  <DocsCard
    title="凭据保险库"
    description="对比标准模式与强化模式，设置或生成主密码，并妥善保存与校验恢复密钥。"
    href="/zh/docs/anyterm/credential-vault"
    icon="shield"
  />
  <DocsCard
    title="主机与跳板机"
    description="从 OpenSSH 或 PuTTY 安全导入主机，为同机管理多账号与多协议，串联跳板机并配置端口转发。"
    href="/zh/docs/anyterm/hosts-and-routes"
    icon="server"
  />
</DocsCardGrid>

## 日常远程工作流

把主机和路由整理好后，就能在一个窗口里把终端、文件、图形桌面和资源监控串联起来。

<DocsCardGrid :cols="2">
  <DocsCard
    title="终端与 tmux"
    description="用 Shell 集成追踪失败命令，并行打开本地终端与 WSL，自定义字体并安全接回远端 tmux。"
    href="/zh/docs/anyterm/terminal-and-tmux"
    icon="code"
  />
  <DocsCard
    title="SFTP 与文件编辑"
    description="在 SSH 旁浏览并编辑远端文件，点击终端路径直达编辑器，防止跳转容器或跳板机后误写目标。"
    href="/zh/docs/anyterm/sftp"
    icon="folder"
  />
  <DocsCard
    title="远程桌面"
    description="直连或经 SSH 隧道打开 RDP 与 VNC，支持本地证书指纹固定、严格只读模式与剪贴板传文件。"
    href="/zh/docs/anyterm/remote-desktop"
    icon="monitor"
  />
  <DocsCard
    title="主机监控"
    description="将关注的主机加入监控列表，并排观察 CPU、内存、磁盘与网络趋势，无需逐台开终端。"
    href="/zh/docs/anyterm/monitoring"
    icon="zap"
  />
</DocsCardGrid>

## AI 与访问控制

AI 能力完全按需启用。启用后，所有服务器凭据依然留在本地保险库，每一条建议命令与文件改动都由你把关。

<DocsCardGrid :cols="2">
  <DocsCard
    title="AI 助手"
    description="接入自有模型服务商，预览脱敏终端片段，按需压缩上下文并配置高危命令拦截规则。"
    href="/zh/docs/anyterm/assistant"
    icon="sparkles"
  />
  <DocsCard
    title="MCP 权限与接管"
    description="通过本地 stdio 接入 Claude Code、Codex 或 Cursor，分级授权主机与标签页，逐条审批并随时接管。"
    href="/zh/docs/anyterm/mcp"
    icon="lock"
  />
  <DocsCard
    title="故障排查"
    description="逐层排查连接超时、macOS 本地网络拦截、主机指纹变更、保险库锁定、SFTP 目标偏移与 MCP 异常。"
    href="/zh/docs/anyterm/troubleshooting"
    icon="wrench"
  />
</DocsCardGrid>

[下载 AnyTerm](/zh/download#anyterm) · [GitHub](https://github.com/geek-fun/AnyTerm)
