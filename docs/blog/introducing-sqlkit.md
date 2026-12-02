---
title: "Introducing SqlKit - open-source Agentic SQL desktop app for all your SQL databases"
description: "SqlKit is an open-source, fast native desktop SQL client for all your SQL databases, with schema-aware query editing, visual EXPLAIN plans, Agentic Data Studio, and a local MCP Bridge for coding agents."
date: 2026-12-02
summary: "An open-source native desktop client for all your SQL databases, with schema-aware query editing, visual EXPLAIN plans, Agentic Data Studio, and local MCP support."
featured: true
tags: ["SqlKit", "SQL", "AI Agent"]
cover:
  src: /blog/covers/introducing-sqlkit.webp
  thumbnail: /blog/covers/introducing-sqlkit-thumb.webp
  alt: "SqlKit desktop SQL client in dark mode showing the schema object tree, Monaco SQL editor, query results grid, and built-in AI Assistant sidebar."
  height: 675
head:
  - - meta
    - name: keywords
      content: SqlKit, open source SQL client, AI SQL client, Agentic Data Studio, PostgreSQL GUI, MySQL GUI, SQL Server GUI, Oracle GUI, SQLite GUI, DuckDB GUI, ClickHouse GUI, Rust Tauri desktop app, MCP database client, natural language to SQL
  - - link
    - rel: canonical
      href: https://www.geekfun.club/blog/introducing-sqlkit
---

# Introducing SqlKit - open-source Agentic SQL desktop app for all your SQL databases

[SqlKit](/products/sqlkit/) is an open-source desktop SQL client for macOS, Windows, and Linux, built alongside [DocKit](/products/dockit/), our NoSQL client:

- Connect to all your SQL databases in one app (PostgreSQL, MySQL, SQL Server, SQLite, ClickHouse, Oracle, DuckDB, Snowflake, BigQuery, Databricks, Cassandra, and more) with no manual setup.
- Keep each connection in its own tab with its own schema tree, live autocomplete, formatting, saved `.sql` files, and searchable query history with favorites and one-click re-runs.
- Press `F6` on any query for visual `EXPLAIN` and `EXPLAIN ANALYZE` trees, edit rows inline, explore interactive ER diagrams, and move data in or out with guided CSV, JSONL, SQL, and Excel wizards.
- Reach private databases through SSL/TLS or reusable single-hop and multi-hop SSH tunnels, with `~/.ssh/config` alias support and system HTTP proxy routing.
- Use Agentic Data Studio or the Queries AI sidebar in plain English with your own model key or local Ollama, tuned with global and per-connection LLM context prompts, live context tracking, and compaction.
- Let Claude Code, Codex, Cursor, and other coding agents query your saved databases through the local MCP Bridge, governed by fine-grained per-connection permissions (`read`, `create`, `update`, `delete`, `manage`) and human approval before destructive actions run.
- Keep connection settings, API keys, and chat history on your own machine with zero usage telemetry.

## Why build another SQL client

When we started [DocKit](/products/dockit/), the goal was a native desktop app we could open in a second to inspect an Elasticsearch index, browse a DynamoDB table, or run a MongoDB query without waiting on a browser tool. Daily SQL work has the same annoyance, just spread across more engines. In the morning you are digging into a partitioned table in PostgreSQL; by afternoon you are checking a MySQL report, opening a SQLite file from a test run, or troubleshooting an Oracle or Snowflake query. Keeping track of which tab hits which connection gets old fast.

DBeaver, DataGrip, and Navicat are mature tools with loyal users and healthy businesses, so they have little reason to tear up decade-old architectures. Years of additions left them heavy, with deep menus and AI bolted on as a chat sidebar where you still end up copying generated SQL out, pasting it into an editor, running it by hand, and pasting stack traces back when it breaks.

Coding agents already read repositories and run test suites on their own. Database work follows a similar loop: inspect a schema, draft a query, check the execution plan or rows, adjust, and run again. We built SqlKit from scratch so agents can work directly against live metadata under AST write checks and per-connection permissions, while the everyday SQL editor and table browser stay fast and local.

## Agentic Data Studio and the Queries AI sidebar

SqlKit includes two AI workspaces, both built on `data-studio-agent` and your own model keys.

Agentic Data Studio is a full-page workspace covering PostgreSQL, MySQL, SQL Server, SQLite, DuckDB, Oracle, Dameng DM8, and wire-compatible engines. You can attach several saved connections to one session, keep conversation history in local SQLite grouped under Pinned, Recent, and Archived (with configurable archive retention), and pick separate default models for Data Studio and the Queries sidebar.

For LLM context settings, you can write both a global system prompt and per-connection context notes for conventions like soft-delete columns, currency units, or tenant filters. Those per-connection notes are injected whenever a database is attached in Data Studio and exposed through MCP connection metadata as well. A live context indicator tracks token usage against the model window (including custom context window overrides per provider), with automatic compaction and a one-click Compact Now option.

Inside Queries, the AI Assistant sidebar opens as a resizable right drawer across any connected engine. It already sees your active connection, current schema, and open SQL editor, so you can ask it to explain a query, track down an error, or rewrite a slow statement without leaving your tab.

You can ask in plain English:

> "Find the top 10 customers by revenue this quarter."

The agent reads live metadata, finds the right tables and joins, writes SQL in your database's dialect, and runs the read query. Give it a slow query and it checks the indexes and execution plan, suggests a rewrite, and explains where the time goes.

![SqlKit Agentic Data Studio answering a plain-English revenue question by running parallel read-only SQLite queries, returning a formatted summary table, and showing the generated SQL](/blog/introducing-sqlkit/sqlkit-data-studio-query.png)

### Five layers of safety

Writing SQL or NoSQL DSL by hand is boring, but giving a coding agent direct database access is worrisome: leaked credentials or unapproved destructive queries can cause serious damage. You cannot rely on a system prompt to protect production, so the safety checks in SqlKit and DocKit live in code. Every request from Agentic Data Studio, the AI sidebar, or external MCP clients passes through the same five-layer fail-closed gate before touching a real database.

![SqlKit five-layer AI safety architecture covering Data Studio, the SqlKit and DocKit AI sidebar, and MCP clients through risk-separated tools, fail-closed per-connection policies, sqlparser AST and CQL write guards, interactive Ask-mode approval cards, database user grants, and local-only credential isolation](/blog/introducing-sqlkit/sqlkit-five-layer-safety.png)

We built the database tools from scratch, each with a clear risk level, and paired them with fine-grained per-connection permissions across five actions (`read`, `create`, `update`, `delete`, and `manage`) plus quick presets (`Inherit`, `No access`, `Read only`, `Read & write data`, `Full access`, or `Custom`). For example, you can block all deletes on production so data cannot be wiped by mistake, or narrow permissions further inside an individual chat session. Human approval stays in the agent loop (destructive operations always ask for confirmation, and approval never bypasses a denied connection rule), so destructive actions never run silently. Like many developers, we believe AGI will eventually take care of the whole system, but on the way there, a database harness like DocKit and SqlKit is still needed as a guardrail when agents touch real databases.

See the [AI permissions and safety guide](/docs/sqlkit/ai-permissions) for the full policy matrix and approval modes.

### Bring your own model

SqlKit is not tied to any single model vendor. AI settings include 22 presets (OpenAI, Anthropic, Google Gemini, DeepSeek, Grok, Mistral, Azure OpenAI, OpenRouter, Ollama, LM Studio, and more) alongside custom OpenAI-compatible and Anthropic-compatible endpoints. API keys stay local on your machine, each provider supports its own HTTP proxy and live model sync, and pointing at Ollama or LM Studio keeps inference offline.

## Local MCP Bridge for coding agents

If you already spend most of your day in Claude Code, OpenAI Codex, Cursor, Windsurf, or OpenCode, turning on the local MCP Bridge lets those tools query your saved connections through [`@geek-fun/data-studio-mcp`](https://www.npmjs.com/package/@geek-fun/data-studio-mcp):

```bash
# Claude Code
claude mcp add --transport stdio data-studio -- npx -y @geek-fun/data-studio-mcp

# OpenAI Codex
codex mcp add data-studio -- npx -y @geek-fun/data-studio-mcp
```

Coding agents use the same 25 risk-separated tools (`list_connections`, `describe_table`, `execute_query`, `explain_query`, `list_sessions`, `get_slow_queries`, plus controlled write and DDL tools), live schema resources, built-in prompts (`explore-database`, `inspect-table`, `debug-query`), and an optional `--readonly` flag under the exact per-connection permissions set in SqlKit. Your passwords never leave SqlKit, Settings shows active connected MCP clients, and closing the main window keeps the bridge running in the menu bar or system tray. See the [MCP Bridge guide](/docs/sqlkit/mcp-bridge) or the [Codex MCP walkthrough](/blog/connect-codex-databases-mcp) to wire it up.

## Clean architecture, maximum database compatibility

Core relational engines compile straight into the Rust binary, so day-to-day work with PostgreSQL, MySQL, SQL Server, SQLite, or ClickHouse never touches a JVM. Wire-compatible and HTTP SQL engines reuse native Rust adapters as well. When you need Oracle, DuckDB, Snowflake, BigQuery, Databricks, Cassandra, or enterprise engines like Dameng DM8 and KingbaseES, SqlKit installs a managed Eclipse Temurin JRE 25 runtime and downloads the verified JDBC driver on demand from JRE & JDBC Drivers settings.

![SqlKit five-layer adapter architecture splitting native Rust, PostgreSQL-wire, MySQL-wire, and HTTP SQL engines from the auto-managed on-demand JRE 25 JDBC bridge](/blog/introducing-sqlkit/sqlkit-adapter-architecture.png)

Each database profile has its own default port, formatter dialect, and capability flags so the UI only shows what that engine supports. Cassandra and ScyllaDB, for instance, map keyspaces to schemas, read `system_schema` directly, and skip foreign keys and views. Connection details for every engine are in the [supported databases and JDBC drivers catalog](/docs/sqlkit/supported-databases).

## The SQL editor and execution plans

Each connection in Queries opens in its own workspace tab with a dedicated object tree and database picker. Switching connections keeps your results, filters, scroll position, and editor history intact, and the toolbar always shows which connection and database a tab will hit before you run anything.

The editor runs on Monaco, the same engine VS Code uses, synced to Light, Dark, or System themes across 7 UI languages. Autocomplete pulls live schema metadata across 6 dialect profiles (`sql`, `mysql`, `pgsql`, `mssql`, `plsql`, `sqlite`) for databases, schemas, tables, columns, keywords, functions, and data types. Formatting supports 18 SQL dialects via `Shift+Option+F` on macOS or `Shift+Alt+F` on Windows and Linux.

Press `Cmd+Enter` on macOS or `Ctrl+Enter` on Windows and Linux to run selected text or the statement under your cursor, or click the play icon in the gutter. The statement scanner splits multi-statement scripts properly, including PostgreSQL `$$` blocks and CQL batches, and lets you switch between multiple result sets from a dropdown. Save scripts as real local `.sql` files on disk with `Cmd/Ctrl + S` (with rename, connection reassignment, and Reveal in Finder/Explorer). A dedicated Query History page keeps up to 500 local runs (starred favorites are never evicted) with full-text search across SQL, connection, and database, success/error filters, execution times, Clear Non-Favorites, and one-click re-run in a new tab.

Hit `F6` (or right-click a statement) to run `EXPLAIN` or `EXPLAIN ANALYZE` at the cursor without highlighting anything first. You get three tabs: an interactive Tree View that shows total estimated cost and flags the most expensive operator, a flat Summary Table, and the engine's Raw Output.

![SqlKit Queries workspace showing a PostgreSQL join query and its visual EXPLAIN Tree view highlighting estimated cost and the most expensive Sort node](/sqlkit-explain-tree.png)

## Browsing tables, schemas, and ER diagrams

Double-click any table in the object tree to look at rows, columns, indexes, foreign keys, triggers, and `CREATE` DDL without writing a query. When you need a new table, the visual Create Table dialog lets you reorder columns, pick from 27 SQL data types, set defaults and constraints, and inspect the generated `CREATE TABLE` DDL before running it.

The grid uses virtual scrolling so large result sets stay snappy. You can search across columns, drop a raw SQL `WHERE` clause into the filter bar, apply column operators (`=`, `!=`, `LIKE`, `>=`, `<=`, `BETWEEN`), open nested JSON cells in a dedicated viewer, and edit, duplicate, or batch-delete rows with primary-key checks. For single-table `SELECT` queries, SqlKit checks editability automatically so you can fix a row right inside a query tab, or export the results as CSV, JSON, or SQL.

![SqlKit table browser with virtual-scrolled data grid, SQL WHERE filtering, column types, and inline row actions](/sqlkit-data-view-table-ui.png)

For schema visualization and bulk data movement, SqlKit includes two dedicated tools. Interactive ER diagrams lay out live foreign-key links with Dagre, complete with a schema picker, table search, expandable column lists, drag-to-arrange table cards, canvas pan and trackpad pinch zoom, Fit to Screen and Reset Layout controls, connected-table highlighting, and double-click to open any table. Bulk Transfer includes guided Export (2-step) and Import (3-step) wizards for CSV, JSONL, SQL, and Excel (`.xlsx`) at table, database, or server scope, with automatic format detection, 10-row import preview, column mapping, conflict modes (`Skip`, `Replace`, `Upsert`, `Abort`), Dry Run checks, and a background Task Manager.

![SqlKit interactive ER diagram showing tables, column types, primary keys, and foreign-key relationships](/sqlkit-er-diagram-ui.png)

## Security, SSL, and SSH tunnels

Connection configs, credentials, and API keys stay stored locally on your machine, and SqlKit collects zero usage telemetry. SqlKit supports five SSL/TLS modes (`disable` through `verify-full`) with custom CA and client certificates, while Connection Guardian monitors connection health in the background, reconnects dropped sessions with exponential backoff, tracks a live quality score, and retries table reads once without replaying writes.

For private networks, you can save reusable SSH tunnel profiles, drag to reorder multi-hop bastion chains with a live path preview, pull host aliases from `~/.ssh/config`, route the first hop through the OS HTTP CONNECT proxy, and authenticate with passwords, private keys with passphrases, Unix SSH agent, or Windows Pageant, with automatic tunnel keepalive and reconnect.

![SqlKit Edit Connection dialog showing SSL/TLS modes, SSH tunnel hop settings, and per-connection AI permission controls](/sqlkit-ssh-tunnel-ui.png)

## How SqlKit compares

| | SqlKit | DBeaver | DataGrip | Navicat |
| --- | --- | --- | --- | --- |
| Architecture | Native desktop (Rust + Tauri v2) | Java (Eclipse SWT) | JVM (IntelliJ) | Native (C++) |
| Driver runtime | Native Rust core + on-demand JRE 25 for JDBC | Always JVM (built-in JDBC) | Always JVM (JDBC) | Native / engine drivers |
| Database coverage | Relational, cloud warehouses, enterprise, and CQL across 5 adapter layers | Broad (SQL, NoSQL, cloud) | Major SQL engines | Broad |
| AI and MCP workflow | Built-in Data Studio + Queries sidebar + 25-tool local MCP Bridge with AST guards (BYO LLM / Ollama) | Built-in AI assistant + MCP extension | JetBrains AI add-on + IDE MCP/ACP | Navicat AI Assistant (BYO LLM / Ollama) |
| Open source | Apache 2.0 | Apache 2.0 (open-source core) | Closed source | Closed source |

## Getting started

1. [Download SqlKit](/download#sqlkit) for macOS (Apple Silicon or Intel), Windows, or Linux.
2. Connect a dev database (PostgreSQL, MySQL, SQL Server, Oracle, SQLite, or another supported engine), run a query, and hit `F6` to look at its execution plan.
3. Add your own API key or point at a local Ollama model to try Agentic Data Studio, the Queries AI sidebar, or the local MCP Bridge.

If you try SqlKit, tell us which database you connected and where you got stuck. Issues and pull requests are welcome on GitHub.

- [SqlKit product page](/products/sqlkit/)
- [Documentation](/docs/sqlkit/)
- [SqlKit on GitHub (Apache 2.0)](https://github.com/geek-fun/sqlkit)
- [DocKit for NoSQL databases](/products/dockit/)
