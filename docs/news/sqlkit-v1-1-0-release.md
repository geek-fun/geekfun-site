---
title: SqlKit v1.1.0 adds a redesigned workspace and a conversation quick view in Data Studio
description: A three-column workspace, a quick view with back, forward, and search in Data Studio, shared SSH forwarding with host key checks, and an authenticated MCP Bridge in SqlKit v1.1.0.
date: 2026-12-14
---

# SqlKit v1.1.0 released

The workspace now has three full-height columns: a navigation sidebar, the workspace with its own title bar, and a utility pane. On macOS, the traffic lights merge into the selected connection tab, and an 8px seam separates the workspace from the utility pane. **AI Assistant** and **Tasks** open one at a time in that pane, and you can drag its edge to resize it between 320px and 600px.

Data Studio now has a quick view that lists every turn of a long conversation with a short preview, so you can jump straight to any of them and bookmark the ones you want to return to. Wide screens center the conversation. **Back** and **Forward** step through recently visited conversations (⌘[ and ⌘] on macOS, Alt+← and Alt+→ on Windows and Linux), and a search in the header finds your conversations.

Your messages now appear as frosted-glass capsules. Chat keeps following new output while a response streams or the layout changes, and your reading position is kept when you scroll back up.

The default window size is now 1280×800, centered on first launch. A restored window that would open off-screen or too large, after a monitor change or at a different scale factor, is clamped back into view. On macOS, the first click on an inactive window takes effect.

SSH profiles now appear in the same grid and list arrangement as saved connections. Connections over SSH share forwarding routes and reconnect the tunnel on their own, and you can test the full route from the connection editor. SSH also verifies the host key before sign-in. The fingerprint is saved on first connection, a changed key blocks the connection, and you can clear saved fingerprints in SSH settings. On Windows, SSH agent sign-in works with Pageant and the built-in OpenSSH agent.

A disconnected connection workspace now shows a details card with the endpoint, engine, version, and SSL and SSH settings, plus a **Reconnect** button.

The local MCP Bridge now authenticates AI clients with a dedicated token and checks the `Host` and `Origin` headers. The discovery credentials are removed when SqlKit exits. After you upgrade, AI clients need `@geek-fun/data-studio-mcp` 0.1.15 or later to connect.

The nav rail and tab indicators now animate with a springy liquid slide, buttons respond to presses, and all motion honors reduced-motion settings. Input focus rings and selected-item highlights are refined, selection looks the same across lists, tabs, and the nav rail, and the clear-all actions in History moved into the search row as icon buttons with tooltips.

Undecorated Linux windows can be resized from their edges again, and the copy button in Settings copies the displayed code again.

[Download SqlKit for macOS, Windows, or Linux](/download#sqlkit) or read the [full release notes on GitHub](https://github.com/geek-fun/sqlkit/releases/tag/v1.1.0).
