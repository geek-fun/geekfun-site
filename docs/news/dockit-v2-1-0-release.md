---
title: DocKit v2.1.0 adds a new app shell and a conversation quick view in Data Studio
description: A three-column app shell, a quick view with back, forward, and search in Data Studio, SSH host key verification, and an authenticated MCP Bridge in DocKit v2.1.0.
date: 2026-12-14
---

# DocKit v2.1.0 released

DocKit now opens on a new app shell with three full-height columns: a navigation rail, the workspace, and an optional utility pane. Each workspace has one title bar, and the buttons from the old right-hand tool rail now sit there. On macOS, the traffic lights sit over the navigation rail.

**AI Assistant** and **Task Manager** open one at a time in the utility pane on the right. Drag its edge to resize it between 320px and 600px. Its title and actions are hosted in the window bar.

Data Studio now has a quick view along the left edge of a conversation. It lists every turn with a short text preview. Hover to magnify, click a turn or move with the arrow keys to jump, and bookmark the messages you want to come back to. **Back** and **Forward** step through recently visited conversations (⌘[ and ⌘] on macOS, Alt+← and Alt+→ elsewhere), and the search in the header finds conversations by title, source, or message content.

Your messages now appear as neutral frosted-glass capsules, and assistant answers sit directly on the canvas. Wide windows center the conversation in a reading column. Chat also keeps following new output while a response streams, and switching conversations no longer lets a click land on another conversation's permission or source controls.

The main window remembers its size and position and reopens where you left it. Geometry saved on another monitor or at a different display scale is clamped, so the window never opens off-screen or too small. On Windows and Linux, minimize, maximize, and close sit at the right end of the main bar in place of the native title bar, and Linux windows resize from every edge and corner.

SSH connections now verify the host key before sign-in. The fingerprint is saved on first connection, a changed key blocks the connection, and you can clear saved fingerprints from the SSH profile dialog. On Windows, SSH agent sign-in works with the built-in OpenSSH agent as well as Pageant. HTTP requests, database operations, and Data Studio tools share one tunnel across a chain of SSH profiles, and **Test Connection** in the SSH section checks every hop. MongoDB and HTTPS Elasticsearch, OpenSearch, and DynamoDB connections keep their original hostname through the tunnel, so certificate checks and AWS request signing pass.

The local MCP Bridge now requires authentication. Requests carry a per-session access token, browser-originated requests are rejected, connections set to **No access** are hidden from MCP clients, and the token is removed from disk when DocKit exits. After you upgrade, AI clients need `@geek-fun/data-studio-mcp` 0.1.15 or later to connect; earlier versions get a 401. The setup commands in the **MCP** tab of Settings now request `@latest`.

AI settings adds WorldRouter and Impact Relay as opt-in providers. In Files, folders and saved `.search`, `.partiql`, and `.mongo` queries get their own frosted-glass icons, and the cards in Saved Connections fill the row.

Navigation, tabs, panes, and dialogs now share consistent transitions with immediate press feedback. The active indicator on the navigation rail, connection tabs, and Settings menu slides with a liquid spring, and the system's Reduce Motion setting turns these animations off. Selected items have stronger contrast in dark mode, the **Copy** buttons in the MCP setup guides work again, and on macOS the first click on an inactive window takes effect.

[Download DocKit for macOS, Windows, or Linux](/download#dockit) or read the [full release notes on GitHub](https://github.com/geek-fun/dockit/releases/tag/v2.1.0).
