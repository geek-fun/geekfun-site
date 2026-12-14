---
title: DocKit v2.1.0 adds a new app shell and a conversation quick view in Data Studio
description: A three-column app shell, a quick view with back, forward, and search in Data Studio, SSH host key verification, and an authenticated MCP Bridge in DocKit v2.1.0.
date: 2026-12-14
---

# DocKit v2.1.0 released

DocKit has moved the buttons from the right toolbar to each workspace's title bar. Click **AI Assistant** or **Task Manager** to open it on the right. The pane shows one tool at a time, with its title and controls in the window bar.

If you use the local MCP Bridge, update `@geek-fun/data-studio-mcp` to 0.1.15 or later. Older versions get an HTTP 401 error. The setup commands in the **MCP** tab of Settings now use `@latest`, and the **Copy** buttons in the setup guides work again.

The bridge requires a new access token for each session. It rejects requests from browsers and hides connections set to **No access** from MCP clients. DocKit deletes the token from disk when you quit.

## Finding a message in Data Studio

The quick view on the left shows a short preview of each turn in the conversation. Hover over a preview to enlarge it, then click to jump to that turn. You can also move through the conversation with the arrow keys and bookmark messages for later.

To find a conversation, search by title, source, or message text in the header. Your search stays in place when you switch views. Use **Back** and **Forward** to revisit recent conversations. The shortcuts are ⌘[ and ⌘] on macOS, Alt+← and Alt+→ on Windows and Linux.

Your messages appear in neutral, frosted-glass bubbles. Replies appear directly on the page and scroll into view as the assistant writes. On wide screens, the conversation stays in a centered column.

DocKit also fixes a bug where clicking as you switched conversations could activate the wrong conversation's permission or source controls.

AI settings now include optional presets for WorldRouter and Impact Relay.

## SSH connections

HTTP requests, database operations, and Data Studio tools share one tunnel through the SSH profiles in your route. **Test Connection** in the SSH settings checks every hop. DocKit keeps the original hostname for MongoDB and for HTTPS connections to Elasticsearch, OpenSearch, and DynamoDB, so certificate checks and AWS request signing work through the tunnel.

DocKit checks the host key before signing in. It saves the fingerprint the first time you connect and blocks the connection if the key changes. Once you confirm the change, you can clear the saved fingerprint in the SSH profile dialog. On Windows, you can sign in with either the built-in OpenSSH agent or Pageant.

## Workspace and window controls

The navigation bar, workspace, and optional right pane each span the full height of the window. Drag the edge of the right pane to set its width between 320px and 600px. In Files, folders and saved `.search`, `.partiql`, and `.mongo` queries each have a distinct frosted-glass icon. Cards in Saved Connections fill the row.

DocKit reopens where you left it, at the same size. If you switch monitors or change the display scale, DocKit adjusts the window so it stays on screen and doesn't shrink too far.

On macOS, the window controls sit above the navigation bar. Clicking a control in an inactive window now works on the first click. Windows and Linux use the app's top bar in place of the system title bar, with minimize, maximize, and close on the right. Linux also supports resizing from any edge or corner.

Selected items have more contrast in dark mode. Navigation, tabs, panes, and dialogs use the same transitions and respond as soon as you press a control. The selection indicator slides into place with a slight bounce in the navigation bar, connection tabs, and Settings menu. Turn on Reduce Motion in your system settings to disable these animations.

[Download DocKit for macOS, Windows, or Linux](/download#dockit) or read the [full release notes on GitHub](https://github.com/geek-fun/dockit/releases/tag/v2.1.0).
