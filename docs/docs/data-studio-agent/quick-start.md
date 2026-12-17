---
title: "Database MCP setup and first PostgreSQL query"
description: Connect Codex or Claude Code to PostgreSQL through SqlKit. Enable the Ultimate MCP Bridge, grant read-only access and verify the result of a first query.
head:
  - - meta
    - name: keywords
      content: data studio agent quick start, MCP server install, AI coding agent registration, Claude Code, Codex, Cursor, Windsurf, OpenCode
  - - link
    - rel: canonical
      href: https://www.geekfun.club/docs/data-studio-agent/quick-start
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
      href: https://www.geekfun.club/docs/data-studio-agent/quick-start/
---

# Set up Data Studio Agent for database access

The [@geek-fun/data-studio-mcp package](https://www.npmjs.com/package/@geek-fun/data-studio-mcp) is open source. The desktop MCP Bridge requires a **GEEKFUN Data Studio Ultimate** account or a [7-day trial](/pricing#trial). Sign in and run [SqlKit](/download#sqlkit) for SQL or [DocKit](/download#dockit) for NoSQL on the same computer as your agent.

## 1. Prerequisites: install the desktop apps

Test your development connection in the app. Open **Settings → MCP Bridge**, turn on the bridge and select **Read Only**. Allow just that connection and leave the app running.

- For a SqlKit-only setup, see [SqlKit MCP setup](/docs/sqlkit/mcp-bridge) for the bridge, client configuration, and a first connection check.
- **SQL** databases need SqlKit; **NoSQL** databases need DocKit. Install both for the full tool set.
- The MCP server auto-discovers running backends. It only exposes tools for apps that are actually running.

## 2. Install the MCP server package

Choose either installation method:

**Option A: global install (recommended)**

```bash
npm install -g @geek-fun/data-studio-mcp
```

**Option B: no install needed (npx downloads on first run)**

```bash
npx -y @geek-fun/data-studio-mcp@latest
```

Both work with every agent config below. `npx` resolves the package automatically (it prefers the global install when present, otherwise downloads it on demand). Everything runs locally on your machine without a hosted server or extra API keys.

::: tip MCP package version
DocKit 2.1.0 and SqlKit 1.1.0 require `@geek-fun/data-studio-mcp` 0.1.15 or later. The bridge returns HTTP `401` for older versions.

If you see a `401` after upgrading either app, update a global installation with `npm install -g @geek-fun/data-studio-mcp@latest` or clear the npx cache. Then restart your coding client.
:::

## 3. Register it in your AI coding agent

**OpenAI Codex.** Add the server:

<!--@include: @/.vitepress/includes/data-studio-mcp.md#codex-->

Verify with `codex mcp list`.

**Claude Code.** Add the server for the current project:

<!--@include: @/.vitepress/includes/data-studio-mcp.md#claude-->

For all projects (user scope):

```bash
claude mcp add --scope user --transport stdio data-studio -- npx -y @geek-fun/data-studio-mcp@latest
```

**Cursor.** Create `.cursor/mcp.json` (project) or `~/.cursor/mcp.json` (global):

<!--@include: @/.vitepress/includes/data-studio-mcp.md#cursor-->

**Windsurf.** Create `~/.codeium/windsurf/mcp_config.json` (global only):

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

**OpenCode.** Add to `opencode.json` (project) or `~/.config/opencode/opencode.json` (global):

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

Or run `opencode mcp add` interactively.

**Other MCP clients.** Register a stdio server. Set the command to `npx` and the arguments to `-y @geek-fun/data-studio-mcp@latest`.

## 4. Tune permissions (optional)

In each desktop app, open **Settings → MCP Bridge → Default AI permissions**. Choose **Read** if your coding assistant only needs schema inspection and read queries, then review the connection's settings. If you allow or deny a specific action on a connection, that setting takes priority over the system default.

**Read & modify data** includes data deletion. Choose **Custom** to allow a narrower set of writes. For connection overrides and client-side approvals, see [SqlKit AI permissions](/docs/sqlkit/ai-permissions) or [DocKit AI permissions](/docs/dockit/ai-permissions).

## 5. Start asking

To test PostgreSQL, use a database role with read-only privileges. Give the agent [read-only access](/docs/data-studio-agent/safety) to just one development connection named `demo_pg`. Try this prompt.

> List the connections I can use. If demo_pg is available, run only `SELECT 1 AS connected` on that connection. Otherwise stop.

The query should return one row with `connected = 1`. If the agent can't find the connection, check that SqlKit is running and the bridge is on, then look for the connection in the list of allowed connections. Stick to sample data because the agent can receive query results.

Use plain language. The agent queries your databases for you:

- "List all tables in my PostgreSQL database"
- "Show me the last 10 orders from the Elasticsearch index `orders*`"
- "Find all users older than 30 in MongoDB"
- "Run this query and explain the results"

The agent reads your schema, runs the query, and shows you every step it executed.
