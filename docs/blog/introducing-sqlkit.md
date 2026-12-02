---
title: "Introducing SqlKit: an open-source AI SQL client for all your SQL databases"
description: "SqlKit is an open-source Rust and Tauri desktop SQL client for all your SQL databases across native, wire-compatible, HTTP, and on-demand JDBC adapters, with a Monaco SQL editor, visual EXPLAIN plans, Agentic Data Studio, and a local MCP Bridge."
date: 2026-11-22
cardTitle: "Introducing SqlKit"
summary: "An open-source Rust and Tauri desktop client for all your SQL databases, built with a Monaco editor, visual EXPLAIN plans, Agentic Data Studio, and local MCP support."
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

# Introducing SqlKit: an open-source AI SQL client for all your SQL databases

When we started [DocKit](/products/dockit/), the goal was simple: a desktop app we could open in a second to check an Elasticsearch index, inspect a DynamoDB table, or run a MongoDB query without waiting on a browser tool. Daily SQL work has the same annoyance, just spread across even more engines. In the morning you are digging into a partitioned table in PostgreSQL; by afternoon you are checking a MySQL report, opening a SQLite file left behind by a test run, or troubleshooting an Oracle or Snowflake query. Keeping track of which tab belongs to which connection gets old fast.

DBeaver, DataGrip, and Navicat are mature tools with loyal users for good reason. Years of feature additions also made them heavy, with deep menus and AI bolted on as a sidebar chat box or paid add-on. Most of the time you still end up copying SQL out of a chat pane, pasting it into an editor, running it by hand, and pasting the error back when it fails.

So we built [SqlKit](/products/sqlkit/) from scratch in Rust and Tauri v2. It runs on macOS, Windows, and Linux, connects to all your SQL databases from one desktop app, and puts a regular SQL workspace next to an integrated AI agent and a local MCP bridge. It sits alongside DocKit in the GEEKFUN Data Studio suite: DocKit covers NoSQL, and SqlKit covers SQL.

## Why build another SQL client

DBeaver, DataGrip, and Navicat already have working business models, so they have little incentive to tear up old architectures for how developers work with AI today.

Coding agents already read codebases and run tests on their own. Database work follows a tight loop of its own: inspect a schema, write a query, look at the plan or the rows, tweak it, run it again. A chat pane that cannot see live metadata or run read checks forces you to ferry context back and forth by hand.

With SqlKit, we wanted the agent wired into the client itself, backed by structured tools, AST write checks, and per-connection permissions, while keeping the everyday SQL editor and table browser fast, local, and open source under Apache 2.0.

## Agentic Data Studio and the Queries AI sidebar

SqlKit includes two AI workspaces inside [Ultimate](/pricing), both built on `data-studio-agent` and your own model keys.

Agentic Data Studio is a full-page workspace covering PostgreSQL, MySQL, SQL Server, SQLite, DuckDB, Oracle, Dameng DM8, and wire-compatible engines. You can attach multiple saved connections to a single session, keep conversation history in local SQLite grouped under Pinned, Recent, and Archived, watch context usage with automatic compaction, and set global or per-connection prompts for things like soft-delete columns or tenant filters.

Inside Queries, the AI Assistant sidebar opens as a resizable right drawer. It already sees your active connection, current schema, and open SQL editor, so you can ask it to explain a query, track down an error, or rewrite a slow statement without leaving your tab.

Ask for what you want in plain English:

> "Find the top 10 customers by revenue this quarter."

The agent inspects live metadata, finds the right tables and joins, writes SQL in your database's dialect, and runs the read query. Hand it a slow query and it checks indexes and execution plans, proposes a rewrite, and points out where the time goes.

![SqlKit Agentic Data Studio running multi-step schema and trigger checks before pausing on an Elevated Risk confirmation card with the exact SQL statement](/sqlkit-ai-approval-card.png)

### Five layers of safety

You cannot rely on a system prompt to stop an agent from running a bad write against production. The guardrails have to live in code, so Agentic Data Studio, the Queries sidebar, and external MCP clients all pass through the same five checks:

1. Queries execute under the database login saved in your connection. A read-only database user stays read-only no matter what the client asks for.
2. Every tool call is checked fail-closed (`connection policy -> system default -> deny`). Each connection can be set to `No Access` (completely invisible to AI and MCP), `Read`, `Read & Modify Data`, `Full Access`, or `Custom` across five separate actions (Read, Create, Update, Delete, Manage).
3. Before `sqlkit__execute_query` runs anything, `sqlparser` parses the SQL into an AST to block writes, including data-modifying CTEs (`WITH ... UPDATE ... RETURNING *`). Cassandra and ScyllaDB use a dedicated CQL classifier for the same check.
4. Reads (`execute_query`), writes (`execute_write`), deletes (`execute_delete`), DDL (`execute_ddl`), and DBA operations are separate tools tied to separate permissions.
5. In Ask mode, elevated writes and destructive calls stop on an inline confirmation card showing the exact SQL along with `Allow Once`, `Always Allow`, `Deny`, `Always Deny`, and `Cancel`. Database passwords, SSH keys, and TLS private keys stay in your OS keychain and never go to an LLM.

See the [AI permissions and safety guide](/docs/sqlkit/ai-permissions) for the full policy matrix.

### Bring your own model

Nothing ties SqlKit to a single model vendor. AI settings include 20+ presets (OpenAI, Anthropic, Google Gemini, DeepSeek, Grok, Mistral, Azure OpenAI, OpenRouter, Ollama, LM Studio, and more) alongside custom OpenAI-compatible and Anthropic-compatible endpoints. API keys stay on your machine, each provider can use its own HTTP proxy, and pointing at Ollama or LM Studio keeps inference offline.

## All your SQL databases across five adapter layers

Core relational engines compile straight into the Rust binary, so day-to-day work with PostgreSQL, MySQL, SQL Server, SQLite, or ClickHouse never touches a JVM. When you need Oracle, DuckDB, Snowflake, BigQuery, Databricks, Cassandra, or enterprise engines like Dameng DM8 and KingbaseES, SqlKit installs a managed Eclipse Temurin JRE 25 runtime and downloads the verified JDBC driver on demand from JRE & JDBC Drivers settings.

| Layer | Supported databases |
| --- | --- |
| Native Rust adapters | PostgreSQL, MySQL, SQL Server, SQLite, SQLCipher, ClickHouse (native HTTP) |
| PostgreSQL-wire compatible | CockroachDB, Amazon Redshift, YugabyteDB, TimescaleDB, AlloyDB, Cloud SQL for PostgreSQL, Greenplum, QuestDB, CrateDB, Materialize, EnterpriseDB, Fujitsu Enterprise Postgres, GaussDB, openGauss, HighGo DB, Vastbase, GBase 8c, UXDB |
| MySQL-wire compatible | MariaDB, TiDB, OceanBase (MySQL mode), StarRocks, Apache Doris, SelectDB, PolarDB, TDSQL, GoldenDB, Databend, SingleStore, Manticore Search, Cloud SQL for MySQL |
| HTTP SQL engines | Trino, Presto, rqlite, Turso (libSQL) |
| On-demand JDBC Bridge | Oracle Database, DuckDB, Snowflake, Google BigQuery, Databricks SQL, IBM Db2, IBM Informix, SAP HANA, Teradata, Vertica, Exasol, Firebird, Apache Hive, Apache Kylin, H2, Apache Derby, InterSystems IRIS, Microsoft Access, Apache Cassandra, ScyllaDB, Dameng (DM8), KingbaseES, OceanBase (Oracle mode), GBase 8a, XuguDB, YashanDB, TDengine |

Each database profile carries its own default port, formatter dialect, and capability flags so the UI only shows what that engine supports. Cassandra and ScyllaDB, for instance, map keyspaces to schemas, read `system_schema` directly, and skip foreign keys and views. Connection details for every engine live in the [supported databases and JDBC drivers catalog](/docs/sqlkit/supported-databases).

![SQL databases supported by SqlKit across native Rust, wire-compatible, HTTP SQL, and on-demand JDBC Bridge adapters](/sqlkit-database-list.png)

## The SQL editor and execution plans

Each connection in Queries opens in its own workspace tab with a dedicated object tree and database picker. Switching connections leaves your results, filters, scroll position, and editor history where you left them, and the toolbar always shows which connection and database a tab will hit before you run anything.

The editor runs on Monaco, the same engine VS Code uses, synced to Light or Dark mode. Autocomplete pulls live schema metadata across 6 dialect profiles (`sql`, `mysql`, `pgsql`, `mssql`, `plsql`, `sqlite`), covering databases, schemas, tables, columns, keywords, functions, and data types. Formatting covers 17 SQL dialects via `Shift+Option+F` on macOS or `Shift+Alt+F` on Windows and Linux.

Press `Cmd+Enter` on macOS or `Ctrl+Enter` on Windows and Linux to run selected text or the statement under your cursor, or click the play icon in the gutter. The statement scanner splits multi-statement scripts properly, including PostgreSQL `$$` blocks and CQL batches, and lets you switch between multiple result sets from a dropdown. Save scripts as local `.sql` files with `Cmd/Ctrl + S`, or pull earlier runs back from searchable local history with status filters and favorites.

Hit `F6` (or right-click a statement) to run `EXPLAIN` or `EXPLAIN ANALYZE` at the cursor without highlighting anything first. You get three tabs: an interactive Tree View that shows total estimated cost and flags the most expensive operator, a flat Summary Table, and the engine's Raw Output.

![SqlKit Queries workspace showing a PostgreSQL join query and its visual EXPLAIN Tree view highlighting estimated cost and the most expensive Sort node](/sqlkit-explain-tree.png)

## Browsing tables, schemas, and ER diagrams

Double-click any table in the object tree to look at rows, columns, indexes, foreign keys, triggers, and `CREATE` DDL without writing a query. When you need a new table, the visual Create Table dialog lets you drag columns into order, pick from 27 SQL data types, set defaults and constraints, and inspect the generated `CREATE TABLE` DDL before running it.

The grid uses virtual scrolling so large result sets stay snappy. You can search across columns, drop a raw SQL `WHERE` clause into the filter bar, apply column operators (`=`, `!=`, `LIKE`, `>=`, `<=`, `BETWEEN`), open nested JSON cells in a dedicated viewer, and edit, duplicate, or batch-delete rows with primary-key checks. For single-table `SELECT` queries, SqlKit checks editability automatically so you can fix a row right inside a query tab, or export the results as CSV, JSON, or SQL.

![SqlKit table browser with virtual-scrolled data grid, SQL WHERE filtering, column types, and inline row actions](/sqlkit-data-view-table-ui.png)

Ultimate adds two visual tools for schema and data work. Interactive ER diagrams plot live foreign-key links with Dagre layout, drag-to-arrange table cards, trackpad pinch zoom, connected-table highlighting, and double-click to jump straight to a table. Bulk Transfer gives you 4-step Export and Import wizards for CSV, JSONL, SQL, and Excel (`.xlsx`) at table, database, or server scope, with column mapping, conflict modes (`Skip`, `Replace`, `Upsert`, `Abort`), Dry Run checks, and a background Task Manager.

![SqlKit interactive ER diagram showing tables, column types, primary keys, and foreign-key relationships](/sqlkit-er-diagram-ui.png)

## Local MCP Bridge for coding agents

If you already spend most of your day in Claude Code, OpenAI Codex, Cursor, Windsurf, or OpenCode, turning on the local MCP Bridge (Ultimate) lets those tools query your saved connections through [`@geek-fun/data-studio-mcp`](https://www.npmjs.com/package/@geek-fun/data-studio-mcp):

```bash
# Claude Code
claude mcp add --transport stdio data-studio -- npx -y @geek-fun/data-studio-mcp

# OpenAI Codex
codex mcp add data-studio -- npx -y @geek-fun/data-studio-mcp
```

Coding agents use the same 25 risk-separated tools (`list_connections`, `describe_table`, `execute_query`, `explain_query`, `list_sessions`, `get_slow_queries`, plus controlled write and DDL tools) under the exact per-connection permissions set in SqlKit. Your passwords never leave SqlKit, and closing the main window keeps the bridge running in the menu bar or system tray. See the [MCP Bridge guide](/docs/sqlkit/mcp-bridge) or the [Codex MCP walkthrough](/blog/connect-codex-databases-mcp) to wire it up.

## Security, SSL, and SSH tunnels

Credentials live in your OS keychain (macOS Keychain, Windows Credential Manager, or Linux Secret Service). SqlKit supports five SSL/TLS modes (`disable` through `verify-full`) with custom CA and client certificates, recovers dropped connections through Connection Guardian without replaying writes, and sends no telemetry.

In Ultimate, you can save reusable SSH tunnel profiles, reorder multi-hop bastion chains, pull host aliases from `~/.ssh/config`, route through the OS HTTP CONNECT proxy, and authenticate with passwords, private keys, SSH agent, or Windows Pageant.

![SqlKit Edit Connection dialog showing SSL/TLS modes, SSH tunnel hop settings, and per-connection AI permission controls](/sqlkit-ssh-tunnel-ui.png)

## How SqlKit compares

| | SqlKit | DBeaver | DataGrip | Navicat |
| --- | --- | --- | --- | --- |
| Architecture | Native desktop (Rust + Tauri v2) | Java (Eclipse SWT) | JVM (IntelliJ) | Native (C++) |
| Driver runtime | Native Rust core + on-demand JRE 25 for JDBC | Always JVM (built-in JDBC) | Always JVM (JDBC) | Native / engine drivers |
| Database coverage | Relational, cloud warehouses, enterprise, and CQL across 5 adapter layers | Broad (NoSQL/cloud in paid tiers) | Major SQL engines | Broad (full set in Premium) |
| AI and MCP workflow | Built-in Data Studio + Queries sidebar + 25-tool local MCP Bridge with AST guards (BYO LLM / Ollama, Ultimate) | Built-in AI assistant + paid tiers / MCP extension | JetBrains AI add-on + IDE MCP/ACP | Navicat AI Assistant (BYO LLM / Ollama) |
| Open source | Apache 2.0 | Apache 2.0 (CE) | Closed source | Closed source |
| Suite pricing | Community: free forever; Ultimate: USD 9.90/mo or USD 99/yr (covers SqlKit + DocKit + Data Studio Agent) | Free (CE) / Paid (Lite, EE, Ultimate) | Free non-commercial / Commercial subscription (+ AI add-on) | Lite free / Commercial subscription or perpetual |

### Community and Ultimate

The Community edition is free forever under Apache 2.0 with no connection caps. It covers every supported database profile, native and auto-installed JDBC drivers, the Monaco editor, visual `EXPLAIN` and `EXPLAIN ANALYZE`, schema browsing, visual Create Table, DDL inspection, virtual-scrolled data editing, saved queries, query history, CSV/JSON/SQL export, SSL/TLS, and OS keychain storage.

GEEKFUN Data Studio Ultimate costs USD 9.90/month or USD 99.00/year (with a 7-day free trial) and covers SqlKit, DocKit, and Data Studio Agent together. On the SqlKit side, it adds Agentic Data Studio, the Queries AI Assistant sidebar, the local MCP Bridge and permission editor, interactive ER diagrams, SSH tunnels and jump chains, and Bulk Transfer. Any version released while your subscription is active stays usable locally even if you cancel later. Check the [Pricing page](/pricing) or the [Capabilities guide](/docs/sqlkit/capabilities) for the full matrix.

## Getting started

1. [Download SqlKit](/download#sqlkit) for macOS (Apple Silicon or Intel), Windows, or Linux.
2. Connect a dev database (PostgreSQL, MySQL, SQL Server, Oracle, SQLite, or another supported engine), run a query, and hit `F6` to look at its execution plan.
3. Start the 7-day Ultimate trial if you want to try Agentic Data Studio, the Queries sidebar, or the MCP Bridge with your own API key or a local Ollama model.

If you try SqlKit, tell us which database you connected and where you got stuck. Issues and pull requests are welcome on GitHub.

- [SqlKit product page](/products/sqlkit/)
- [Documentation](/docs/sqlkit/)
- [SqlKit on GitHub (Apache 2.0)](https://github.com/geek-fun/sqlkit)
- [DocKit for NoSQL databases](/products/dockit/)
