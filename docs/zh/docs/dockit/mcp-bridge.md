---
title: 设置 DocKit 本地 MCP 桥接
description: 启动并排查 DocKit MCP 桥接，通过 Data Studio Agent 连接编程助手，并使用 AI 权限控制数据库访问。
---

# 设置本地 MCP 桥接

使用旗舰版账号登录 DocKit 后，编程助手就可以通过 [Data Studio Agent MCP 包](/zh/docs/data-studio-agent/)访问你保存的 MongoDB、DynamoDB 和搜索数据库连接。

桥接服务监听本机的 `127.0.0.1`，校验 `Host` 请求头，并拒绝带有 `Origin` 请求头的请求。每次启动时，DocKit 都会把本次会话的令牌原子写入 `mcp-discovery.json`（Unix 文件权限为 `0600`）。MCP 包会自动读取文件中的令牌，用于 Bearer 认证。

使用 DocKit `>= 2.1.0` 时，请安装 `@geek-fun/data-studio-mcp` `>= 0.1.15`。

## 连接客户端

1. 在 DocKit 中保存并测试数据库连接。打开**设置 → MCP 桥接**，确认状态显示为正在运行及实际端口。如果没有运行，可重启桥接。开启自动启动后，桥接会随 DocKit 一起启动。
2. 如果只需要查看结构和执行只读查询，请在**默认 AI 权限**中选择**读取**，同时核对已保存连接的[单独权限](/zh/docs/dockit/ai-permissions)。
3. 按照 [Data Studio Agent 快速开始](/zh/docs/data-studio-agent/quick-start)在编程助手中注册 MCP 包。可以先让助手列出有权访问的连接，并查看一个开发数据库的结构。

## 客户端找不到连接怎么办？

- 确认 DocKit 正在运行，且当前会话具有旗舰版权限。关闭主窗口后，DocKit 和桥接仍会在托盘后台运行。选择**退出**会停止它们。
- 在 **MCP 桥接**中检查实际监听端口。端口留空时由 DocKit 自动选择。更改端口后请重启桥接。如果固定了 `DOCKIT_MCP_PORT`，该端口必须与 `mcp-discovery.json` 一致，否则客户端不会发送令牌。
- 如果桥接返回 HTTP `401`，请将客户端命令更新为 `npx -y @geek-fun/data-studio-mcp@latest`（最低 `0.1.15`）或清理 `npx` 缓存后重启客户端。
- 桥接已运行但找不到某个连接时，请检查该连接的[实际 AI 权限](/zh/docs/dockit/ai-permissions)。客户端的连接列表只会显示至少允许一项 AI 操作的连接。如果某个工具调用被拒绝，请检查对应的操作权限和数据库账号权限。
