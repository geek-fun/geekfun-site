---
title: "AnyTerm Documentation | SSH, SFTP, Remote Desktop & MCP Guides"
description: "Complete documentation for AnyTerm v0.1.0 on macOS, Windows and Linux: install the native app, protect credentials in the local vault, connect over SSH, SFTP, RDP or VNC, and control AI agent access."
outline: [2, 3]
---

# AnyTerm Documentation

AnyTerm is a native, open-source remote workspace built with Rust and Tauri for macOS, Windows and Linux. It brings SSH terminals, local shells (including Windows WSL), SFTP file editing, RDP and VNC remote desktops, host monitoring, a local encrypted credential vault and scoped AI agent controls into one window.

All features shipped in AnyTerm work locally under the Apache 2.0 license with no GEEKFUN account, no subscription and no telemetry.

## How AnyTerm organizes remote work

Before adding your first server, it helps to know how the four workspace primitives relate:

| Concept | What it holds | Where it lives |
| --- | --- | --- |
| **Host** | A logical machine: display name, address, detected OS, environment label and tags. | Saved in local SQLite (`anyterm.db`) |
| **Connection** | A protocol and account on that host: SSH accounts, jump routes, port forwards, RDP or VNC profiles. | Attached to a host; one host can hold many connections |
| **Keychain** | Reusable named secrets: passwords, SSH private keys, key passphrases and TOTP/HOTP seeds. | Encrypted inside the local Stronghold vault (`vault.snap`) |
| **Session** | A live tab or split pane (SSH terminal, local shell, SFTP Files, RDP or VNC desktop). | Active in memory; layout can be restored without replaying commands |

<DocsFigure src="/anyterm/files-en.webp" alt="SSH and SFTP panes for Edge API" caption="One host can open SSH terminals, SFTP file listings and remote desktops side by side in resizable split panes." :width="2480" :height="1500" eager />

The screenshots in these guides use synthetic demonstration hosts and sample directories. Always check the effective account, environment badge and address in your own window header before changing files or running commands.

## Getting started

Start by installing the native package, setting up your local vault and verifying your first SSH login.

<DocsCardGrid :cols="2">
  <DocsCard
    title="Installation"
    description="Install the signed macOS universal DMG, Windows x64 installer or Linux package, and configure opt-in updates."
    href="/docs/anyterm/installation"
    icon="download"
  />
  <DocsCard
    title="First SSH connection"
    description="Add a host, choose password, key, agent or OTP authentication, verify the host fingerprint and confirm your login."
    href="/docs/anyterm/first-ssh-connection"
    icon="terminal"
  />
  <DocsCard
    title="Credential vault"
    description="Compare Standard and Hardened unlock modes, generate a master password and store your Recovery Key safely."
    href="/docs/anyterm/credential-vault"
    icon="shield"
  />
  <DocsCard
    title="Hosts and jump routes"
    description="Import from OpenSSH or PuTTY, attach multiple accounts and protocols to one host, chain jump hosts and forward ports."
    href="/docs/anyterm/hosts-and-routes"
    icon="server"
  />
</DocsCardGrid>

## Remote work

Once your hosts and routes are saved, combine terminals, file editing, remote desktops and live metrics in one workspace.

<DocsCardGrid :cols="2">
  <DocsCard
    title="Terminal and tmux"
    description="Inspect command exit blocks, open local shells and WSL, customize fonts and reattach verified remote tmux sessions."
    href="/docs/anyterm/terminal-and-tmux"
    icon="code"
  />
  <DocsCard
    title="SFTP and file editing"
    description="Browse directories alongside SSH, click terminal paths to edit files remotely and prevent target mismatches."
    href="/docs/anyterm/sftp"
    icon="folder"
  />
  <DocsCard
    title="Remote desktops"
    description="Connect over RDP or VNC directly or through SSH with TLS certificate pinning, view-only mode and clipboard file transfers."
    href="/docs/anyterm/remote-desktop"
    icon="monitor"
  />
  <DocsCard
    title="Monitoring"
    description="Track CPU, memory, disk and network trends across a watchlist of SSH hosts without opening a shell for every machine."
    href="/docs/anyterm/monitoring"
    icon="zap"
  />
</DocsCardGrid>

## AI and access

AI features are completely optional. When you enable them, credentials stay inside the local vault and every command or file change stays under your control.

<DocsCardGrid :cols="2">
  <DocsCard
    title="Assistant"
    description="Configure your own model provider, preview redacted terminal excerpts, manage context compaction and block unsafe patterns."
    href="/docs/anyterm/assistant"
    icon="sparkles"
  />
  <DocsCard
    title="MCP permissions"
    description="Connect Claude Code, Codex or Cursor over local stdio, scope host grants, approve commands and take over live terminals."
    href="/docs/anyterm/mcp"
    icon="lock"
  />
  <DocsCard
    title="Troubleshooting"
    description="Diagnose timeouts, macOS local-network blocks, changed host keys, vault locks, SFTP mismatches and MCP errors."
    href="/docs/anyterm/troubleshooting"
    icon="wrench"
  />
</DocsCardGrid>

[Download AnyTerm](/download#anyterm) · [GitHub](https://github.com/geek-fun/AnyTerm)
