---
title: SqlKit v1.0.5 adds connection workspaces, cursor explain, and Data Studio conversations
description: Open per-connection workspaces in Queries, run EXPLAIN ANALYZE at the cursor with F6, manage Data Studio conversations, and use Onomeo and LLMTR presets in SqlKit v1.0.5.
date: 2026-12-01
---

# SqlKit v1.0.5 released

In Queries, each connection now opens in its own workspace tab with a dedicated schema tree and database selector. Switching between connections keeps your results, filters, scroll positions, and editor history intact. Connection tabs stay visible in narrow windows, inactive tabs have a **Reconnect** action, and query tabs pick up theme changes right away.

Press `F6` or right-click a statement in the SQL editor to run `EXPLAIN ANALYZE` at the cursor without selecting text first.

Data Studio now lets you start new conversations and switch back to earlier ones, with full history kept in a collapsible sidebar grouped under **Pinned**, **Recent**, and **Archived**. Tool confirmation cards syntax-highlight arguments, reasoning blocks render without extra blank lines between paragraphs, and the AI sidebar keeps receiving updates after you switch to another page.

AI settings adds OpenAI-compatible presets for Onomeo and LLMTR.

Settings, Connections, History, and Transfer drop redundant subtitles and duplicate help text, moving less obvious notes into hoverable info tips. Form fields no longer show a doubled outline on focus, and the schema tree search bar slides open cleanly.

JDBC connections no longer time out while a driver is downloading, and SQL editor autocomplete works again. AI clients can also discover the built-in local data source again and use it through MCP tools without extra connection access setup.

[Download SqlKit for macOS, Windows, or Linux](/download#sqlkit) or read the [full release notes on GitHub](https://github.com/geek-fun/sqlkit/releases/tag/v1.0.5).
