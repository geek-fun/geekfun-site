---
title: "AnyTerm | 首次 SSH 连接"
description: "先向管理员取得主机地址、SSH 端口、用户名和可信的主机密钥指纹。确认有权使用这台机器。"
outline: [2, 3]
---

# 首次 SSH 连接

先向管理员取得主机地址、SSH 端口、用户名和可信的主机密钥指纹。确认有权使用这台机器。

## 打开第一个终端

1. 在「主机」中点 **+** 添加主机。取一个容易辨认的名称，例如「测试环境 API」，再填写实际地址。图中的示例域名仅用于演示。
2. 添加 **SSH** 连接。填写端口（通常是 22）和用户名，按服务器要求选择密码、已保存的密钥、私钥文件或 SSH 代理，再保存。
3. 点主机卡片上的 **SSH**。首次连接时，将完整的主机指纹与可信渠道提供的值逐字核对。发现不一致时取消连接。

<DocsFigure src="/anyterm/setup-zh.webp" :crop="[606, 140, 1268, 1220]" alt="为 Edge API 添加 SSH 连接" caption="填入自己的主机地址和用户名。SSH 默认使用 22 端口。" :width="2480" :height="1500" eager />

## 确认实际登录目标

在 Linux 或 macOS 服务器上运行以下只读命令，依次检查用户名、主机名和工作目录。

```sh
whoami
hostname
pwd
```

<DocsFigure src="/anyterm/identity-zh.webp" :crop="[360, 0, 1070, 630]" alt="在终端核对远程账号和当前目录" caption="示例中，demo 已登录到 edge，当前目录是 /srv/edge。" :width="2480" :height="1500" />

如果账号不对，断开后回到主机卡片重新选择。同一台机器上的不同账号可能有不同的文件权限。

## 相关指南

<div class="docs-section-links">

- [主机与跳板机](/zh/docs/anyterm/hosts-and-routes)
- [SFTP 与文件编辑](/zh/docs/anyterm/sftp)

</div>
