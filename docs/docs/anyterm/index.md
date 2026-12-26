---
title: "AnyTerm | Documentation"
description: "AnyTerm puts SSH terminals, SFTP files and remote desktops in one window on macOS, Windows and Linux. Start with an existing server and an account you have permission to use."
outline: [2, 3]
---

# AnyTerm Documentation

AnyTerm puts SSH terminals, SFTP files and remote desktops in one window on macOS, Windows and Linux. Start with an existing server and an account you have permission to use.

A host represents a machine. Add separate connections for each account or protocol. Sessions are the live terminals, file views and desktops you open from those connections.

<div class="docs-section-links">

- [Installation](/docs/anyterm/installation)
- [First SSH connection](/docs/anyterm/first-ssh-connection)
- [Credential vault](/docs/anyterm/credential-vault)

</div>

<DocsFigure src="/anyterm/files-en.webp" alt="SSH and SFTP panes for Edge API" caption="The SFTP pane shows its actual destination beside the shell and the /srv/edge listing." :width="2480" :height="1500" eager />

The screenshots use example hosts and sample data. Follow the account, environment and address in your own window before making a change.

## Getting started

- **[Installation](/docs/anyterm/installation)** — Pick a desktop installer and open AnyTerm for the first time. You can connect to a server without creating a GEEKFUN account.
- **[First SSH connection](/docs/anyterm/first-ssh-connection)** — Connect to a machine you control. Ask its administrator for the host address, SSH port, username and expected host key fingerprint.
- **[Credential vault](/docs/anyterm/credential-vault)** — Choose an unlock policy for saved passwords, private keys and one-time code seeds. The encrypted vault stays on this device.
- **[Hosts and jump routes](/docs/anyterm/hosts-and-routes)** — Keep multiple accounts on one host and make the route explicit. For private servers, obtain an approved network path or jump host first.

## Remote work

- **[Terminal and tmux](/docs/anyterm/terminal-and-tmux)** — Use shell markers to review failed commands. Run longer interactive work inside a remote tmux session if you expect the connection to drop.
- **[SFTP and file editing](/docs/anyterm/sftp)** — Browse files over your existing SSH connection. Confirm the actual SFTP account and path before uploading or saving.
- **[Remote desktops](/docs/anyterm/remote-desktop)** — Connect to an existing RDP or VNC service. Choose RDP for a Windows session or VNC to view a shared display on a compatible host.
- **[Monitoring](/docs/anyterm/monitoring)** — Compare load across SSH hosts, then inspect a single machine without opening an interactive terminal for every server.

## AI and access

- **[Assistant](/docs/anyterm/assistant)** — Ask the Assistant about a terminal problem while keeping control of which context goes to your model provider.
- **[MCP permissions](/docs/anyterm/mcp)** — Give an external coding agent access to one test host through the local MCP bridge. Host grants and permission to read terminal output are separate.
- **[Troubleshooting](/docs/anyterm/troubleshooting)** — Start with the last successful step. A reachable server, an authenticated account and a live shell are different checkpoints.

[Download AnyTerm](/download#anyterm) · [GitHub](https://github.com/geek-fun/AnyTerm)
