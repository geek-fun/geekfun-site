---
title: "AnyTerm | 远程桌面"
description: "连接已启用的远程桌面服务。访问 Windows 会话常用 RDP，查看兼容设备上的共享屏幕可用 VNC。"
outline: [2, 3]
---

# 远程桌面

连接已启用的远程桌面服务。访问 Windows 会话常用 RDP，查看兼容设备上的共享屏幕可用 VNC。

## 打开远程桌面

1. 临时连接可在 **会话 → + → 远程桌面** 中创建。经常访问的机器可以直接在主机卡片中添加该协议。
2. RDP 默认端口是 3389，需要 TLS 和网络级别身份验证。VNC 常用 5900。向管理员确认实际端口和安全模式。
3. 选择直连，或选择已有 SSH 路径访问 SSH 主机回环地址上的桌面服务。通过可信渠道核对证书指纹。传统 VNC 只应在 SSH 隧道或隔离网络内使用。

<DocsFigure src="/anyterm/desktop-zh.webp" :crop="[550, 96, 896, 1037]" alt="RDP 快速连接设置" caption="快速连接表单可选择路径、RDP 账号、分辨率和仅查看模式。" :width="1984" :height="1200" eager />

## 与本机使用者协作

先开启「仅查看」观察屏幕。允许控制时，单击画面捕获键盘，按 Ctrl + Alt + G 释放键盘。

如果本机用户接管了桌面，先和对方确认再重新连接。断开共用的 SSH 连接也会中断依赖它的远程桌面。

## 相关指南

<div class="docs-section-links">

- [主机与跳板机](/zh/docs/anyterm/hosts-and-routes)
- [故障排查](/zh/docs/anyterm/troubleshooting)

</div>
