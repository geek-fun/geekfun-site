---
title: DocKit v2.0.5 adds context-aware MongoDB completion and a new Data Studio sidebar
description: Context-aware MongoDB completion, persistent database switching, a new Data Studio conversation sidebar, and Onomeo, LLMTR, and Morse presets in DocKit v2.0.5.
date: 2026-12-01
---

# DocKit v2.0.5 released

MongoDB editor completion now follows cursor context across collections, method chains, and `$` operators. Switching databases from the toolbar saves the change and refreshes collections right away.

The Data Studio conversation sidebar now collapses and groups threads under **Pinned**, **Recent**, and **Archived**. Threads get automatic titles you can edit inline, relative timestamps, a read-only archive mode, and an auto-delete retention setting in the **AI** tab of Settings. Tool confirmation cards show syntax-highlighted arguments with copy and expand controls, plain-language risk descriptions, and warnings for high-impact actions. Reasoning blocks also render without extra blank lines between paragraphs.

Split panes now resize with the keyboard or buttons as well as by dragging. Delete confirmations for files, folders, documents, and indexes name the target and block duplicate submissions while the delete is running.

AI settings adds presets for Onomeo, LLMTR, and Morse. If you use UberLLM, look for MartLLM instead; the links are updated and existing configurations still work.

Saved-connection filters and sort order, History search, and Manage list filters no longer reset when you switch tabs or views. Long editor tab titles truncate with an ellipsis and a full-name tooltip instead of running under the close button, search bar icons line up across views, and missing translations in toasts, copy errors, and the SSH profile dialog now show localized text instead of raw key names. Listing connections and MCP tools now returns saved connection metadata without per-connection filtering, while database operations still enforce full permissions.

[Download DocKit for macOS, Windows, or Linux](/download#dockit) or read the [full release notes on GitHub](https://github.com/geek-fun/dockit/releases/tag/v2.0.5).
