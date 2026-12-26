---
title: "AnyTerm | 安装与启动"
description: "选择适合电脑的安装包，首次启动时设置本机凭据保险库。无需注册 GEEKFUN 账号。"
outline: [2, 3]
---

# 安装与启动

选择适合电脑的安装包，首次启动时设置本机凭据保险库。无需注册 GEEKFUN 账号。

[下载 AnyTerm](/zh/download#anyterm) · [GitHub Releases](https://github.com/geek-fun/AnyTerm/releases)

## 在电脑上安装

- **macOS** · 打开通用版 `.dmg`，将 AnyTerm 拖入「应用程序」，再从那里启动。Apple 芯片和 Intel 机型使用同一安装包。
- **Windows x64** · 双击 `.exe` 安装。通过组织的部署工具安装时可用 `.msi`，同一版本选择一种格式即可。
- **Linux x86-64** · Debian 和 Ubuntu 选择 `.deb`，Fedora 和 RHEL 选择 `.rpm`。如果使用 AppImage，先在文件属性中允许执行。

<DocsFigure src="/anyterm/vault-zh.webp" :crop="[568, 173, 848, 854]" alt="凭据保险库的两种解锁方式" caption="初次启动时，可以选择系统钥匙串或每次手动解锁。" :width="1984" :height="1200" eager />

## 第一次启动

选择凭据保险库的解锁方式。在添加生产环境凭据前，先保存好主密码和单独下载的恢复密钥。

进入「主机」。已有 OpenSSH 配置时可以先「导入主机」并预览条目，也可以手动添加第一条 SSH 连接。

## 相关指南

<div class="docs-section-links">

- [凭据保险库](/zh/docs/anyterm/credential-vault)
- [首次 SSH 连接](/zh/docs/anyterm/first-ssh-connection)

</div>
