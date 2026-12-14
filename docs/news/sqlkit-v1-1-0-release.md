---
title: SqlKit v1.1.0 adds a redesigned workspace and a conversation quick view in Data Studio
description: A three-column workspace, a quick view with back, forward, and search in Data Studio, shared SSH forwarding with host key checks, and an authenticated MCP Bridge in SqlKit v1.1.0.
date: 2026-12-14
---

# SqlKit v1.1.0 released

If you lose a connection, you can now reconnect from its workspace. The **Reconnect** button sits on a card with the endpoint, database engine and version, and your SSL and SSH settings.

The local MCP Bridge now authenticates AI clients with a dedicated token and checks the `Host` and `Origin` headers. To connect to SqlKit v1.1.0, your MCP client needs `@geek-fun/data-studio-mcp` 0.1.15 or later. SqlKit removes the local discovery credentials when you quit.

## SSH tunnels

Connections that use the same SSH route and destination share a tunnel. SqlKit reconnects automatically if the tunnel drops. You can test the entire route in the connection editor and browse SSH profiles in the same grid or list view as your saved connections.

Before signing in, SqlKit checks the server's host key. It saves the fingerprint on the first connection and blocks later attempts if the key changes. Once you verify the change, you can clear the fingerprint in SSH settings. Windows users can sign in with Pageant or the built-in OpenSSH agent.

## Reading long conversations in Data Studio

Scroll up while the assistant is replying and Data Studio keeps your place. At the bottom of the conversation, the chat follows new text as it arrives, even when the layout changes.

The quick view shows a short preview of every turn. Click a preview to jump to that point in the conversation, or bookmark a message to find it later. Your messages appear in rounded, frosted-glass bubbles, and the conversation stays centered on wide screens.

Search for a conversation in the header, or use **Back** and **Forward** to revisit recent ones. Press ⌘[ and ⌘] on macOS or Alt+← and Alt+→ on Windows and Linux.

## Workspace and window controls

The workspace has its own title bar and sits between two full-height columns. Navigation is on the left. On the right, you can open either **AI Assistant** or **Tasks** from the title bar and drag the pane's edge to set its width between 320px and 600px.

On macOS, the window controls sit in the selected connection tab, and an 8px gap separates the workspace from the right pane. A click in an inactive window now takes effect immediately. On Linux, you can resize a borderless window from its edges again.

SqlKit opens in the center of the screen at 1280×800 on first launch. If a change in monitor or display scale would leave the window off screen or too large, SqlKit adjusts it to fit.

In History, the buttons for clearing all entries now sit beside the search field. Hover over an icon to see its tooltip. In Settings, you can copy the displayed code with the copy button again.

Focused input fields have a new outline. Lists, tabs, and the navigation sidebar now highlight selections the same way. The tab and sidebar indicators slide into place with a slight bounce, and buttons respond as you press them. All animations respect your system's reduced motion setting.

[Download SqlKit for macOS, Windows, or Linux](/download#sqlkit) or read the [full release notes on GitHub](https://github.com/geek-fun/sqlkit/releases/tag/v1.1.0).
