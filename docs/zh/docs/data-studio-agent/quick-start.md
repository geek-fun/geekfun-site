---
title: 配置数据库 MCP 服务器并验证 PostgreSQL 只读查询
description: 通过 SqlKit 将 Codex 或 Claude Code 连接到 PostgreSQL，启用旗舰版 MCP Bridge，限定只读权限并验证第一条查询的返回结果。
head:
  - - meta
    - name: keywords
      content: data-studio-mcp 安装, MCP 服务器配置, Claude Code MCP, Cursor MCP, Codex MCP
  - - link
    - rel: canonical
      href: https://www.geekfun.club/zh/docs/data-studio-agent/quick-start
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/docs/data-studio-agent/quick-start
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/docs/data-studio-agent/quick-start
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/docs/data-studio-agent/quick-start
---

# 配置 Data Studio Agent 访问数据库

[@geek-fun/data-studio-mcp](https://www.npmjs.com/package/@geek-fun/data-studio-mcp) 是开源的。使用桌面端的 MCP Bridge 时，登录已开通 **GEEKFUN Data Studio 旗舰版** 的账号，或先[免费试用 7 天](/zh/pricing#trial)。在运行智能体的电脑上启动对应的客户端，查 SQL 数据库用 [SqlKit](/zh/download#sqlkit)，查 NoSQL 数据库用 [DocKit](/zh/download#dockit)。

## 1. 前置条件：安装桌面应用

在应用里添加一个开发连接，先测试能否连上。打开**设置 → MCP Bridge**，启用桥接并选中**只读**。只勾选刚才测试的连接，使用期间保持应用运行。

- 若只使用 SqlKit，可按 [SqlKit MCP 配置](/zh/docs/sqlkit/mcp-bridge)检查桥接、配置客户端并验证连接。
- **SQL** 数据库需要 SqlKit；**NoSQL** 数据库需要 DocKit。两个都装可获得完整工具集。
- MCP 服务器自动发现正在运行的后端，只有实际运行的应用所对应的工具才会被暴露。

## 2. 安装 MCP 服务器包

两种等价方式，任选其一：

**方式 A：全局安装（推荐）**

```bash
npm install -g @geek-fun/data-studio-mcp
```

**方式 B：无需安装（npx 首次运行自动下载）**

```bash
npx -y @geek-fun/data-studio-mcp@latest
```

两种方式对下方所有 agent 配置都适用。`npx` 会自动解析包，如果已全局安装则优先使用全局版本，否则按需下载。所有进程都在本机运行，直接复用桌面应用中的本地连接，不依赖云端中转或额外 API key。

::: tip MCP 包版本要求
DocKit 2.1.0 和 SqlKit 1.1.0 需要 `@geek-fun/data-studio-mcp` 0.1.15 或更高版本。旧版本连接时，桥接会返回 HTTP `401`。

升级桌面应用后遇到 `401`，可以运行 `npm install -g @geek-fun/data-studio-mcp@latest` 更新全局安装的包，或清理 npx 缓存。然后重启编程客户端。
:::

## 3. 在你的 AI 编码代理中注册

### OpenAI Codex

运行以下命令注册：

<!--@include: @/.vitepress/includes/data-studio-mcp.md#codex-->

用 `codex mcp list` 验证。

### Claude Code

运行以下命令为当前项目注册：

<!--@include: @/.vitepress/includes/data-studio-mcp.md#claude-->

对所有项目生效（user 作用域）：

```bash
claude mcp add --scope user --transport stdio data-studio -- npx -y @geek-fun/data-studio-mcp@latest
```

### Cursor

创建 `.cursor/mcp.json`（项目）或 `~/.cursor/mcp.json`（全局）：

<!--@include: @/.vitepress/includes/data-studio-mcp.md#cursor-->

### Windsurf

创建 `~/.codeium/windsurf/mcp_config.json`（仅全局）：

```json
{
  "mcpServers": {
    "data-studio": {
      "command": "npx",
      "args": ["-y", "@geek-fun/data-studio-mcp@latest"]
    }
  }
}
```

### OpenCode

添加到 `opencode.json`（项目）或 `~/.config/opencode/opencode.json`（全局）：

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "data-studio": {
      "type": "local",
      "command": ["npx", "-y", "@geek-fun/data-studio-mcp@latest"],
      "enabled": true
    }
  }
}
```

或者运行 `opencode mcp add` 交互式配置。

### 其他 MCP 客户端

添加 stdio 服务器时，命令填 `npx`，参数填 `-y @geek-fun/data-studio-mcp@latest`。

## 4. 调整权限（可选）

在相应桌面应用中打开**设置 → MCP 桥接 → 默认 AI 权限**。如果编程助手只需要查看结构和读取数据，可选择**读取**，并核对连接的设置。如果为某条连接单独允许或拒绝了一项操作，就按该连接的设置执行。

**读取与修改数据**包含删除数据。要只允许部分写入操作，请使用**自定义**。连接权限、会话限制与客户端确认见 [SqlKit AI 权限](/zh/docs/sqlkit/ai-permissions)或 [DocKit AI 权限](/zh/docs/dockit/ai-permissions)。

## 5. 开始提问

第一次测试 PostgreSQL 时，用只读数据库账号建一个名为 `demo_pg` 的开发连接。只给智能体开放这一个连接的[只读权限](/zh/docs/data-studio-agent/safety)，然后发给它下面这条指令。

> 列出可用连接。如果有 demo_pg，只在这个连接上执行 `SELECT 1 AS connected`，否则停止。

查询应该只返回一行，值为 `connected = 1`。如果智能体找不到连接，先看 SqlKit 是否还在运行、桥接是否开启，再核对允许访问的连接列表。智能体能收到查询结果，测试时请用样例数据。

直接用自然语言提问，代理会替你查询数据库：

- "列出我 PostgreSQL 数据库里的所有表"
- "显示 Elasticsearch `orders*` 索引里最近的 10 条订单"
- "找出 MongoDB 里所有大于 30 岁的用户"
- "运行这条查询并解释结果"

代理会先读取表结构再执行查询，并在回复中展示实际运行的每一条语句。
