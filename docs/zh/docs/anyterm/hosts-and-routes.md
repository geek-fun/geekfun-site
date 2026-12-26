---
title: "AnyTerm | 主机与跳板机"
description: "为一台机器保留多种登录方式。连接内网主机前，请先取得获准的网络路径或跳板机账号。"
outline: [2, 3]
---

# 主机与跳板机

为一台机器保留多种登录方式。连接内网主机前，请先取得获准的网络路径或跳板机账号。

## 导入或添加连接

1. 在 **主机 → + → 导入主机** 中预览 AnyTerm JSON、OpenSSH 命名别名或 PuTTY 配置。核对地址，再选择需要导入的条目。
2. 同时选中目标依赖的跳板机。检查本机私钥路径，重新关联凭据。未识别的 OpenSSH 配置项需要逐项检查。
3. 点击主机名称，继续添加其他 SSH 账号或远程桌面。用「部署」「只读排查」等用途标记不同的连接。

<DocsFigure src="/anyterm/connections-zh.webp" :crop="[480, 205, 1024, 790]" alt="主机的账号与协议设置" caption="同一台 Mac 保存了 SSH 和 VNC 两条连接，设置互相独立。" :width="1984" :height="1200" eager />

## 检查跳转顺序

按实际经过的顺序选择已保存的 SSH 跳板连接。逐跳核对身份，到达目的端后再确认会话中的最终账号和路径。

能登录网关并不代表有权登录目标服务器。如果最后一跳拒绝认证，请单独检查目标账号。

## 相关指南

<div class="docs-section-links">

- [首次 SSH 连接](/zh/docs/anyterm/first-ssh-connection)
- [远程桌面](/zh/docs/anyterm/remote-desktop)

</div>
