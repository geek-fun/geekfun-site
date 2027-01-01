---
title: "MCP Permissions, Agent Activity & Takeover in AnyTerm"
description: "Connect Claude Code, Codex or Cursor to AnyTerm over local stdio MCP, enforce per-host and per-tab grants, approve commands and take over live terminals."
outline: [2, 3]
---

# MCP permissions

AnyTerm embeds a local Model Context Protocol (MCP) bridge so external coding agents such as Claude Code, OpenAI Codex, Cursor, Windsurf or OpenCode can inspect logs, check resources or run approved commands on saved hosts without ever receiving your SSH passwords, private keys or OTP seeds.

The bridge is off by default, stays on your local machine and requires no GEEKFUN account or subscription.

## Connect a local MCP client

<DocsSteps>

### Enable the bridge and grant a test host

Open **Agents → Client access**, turn on the local bridge and enable only the specific capabilities needed for a non-production test host. Keep the AnyTerm desktop app running while the client connects.

### Point your stdio MCP client at AnyTerm

Configure your coding agent to launch the installed AnyTerm executable with `mcp-serve` as its sole argument (replace the executable path with the install location on your OS). Do not put SSH credentials or host keys in the MCP client config.

::: code-group

```json [macOS (Claude Code / Cursor)]
{
  "mcpServers": {
    "anyterm": {
      "command": "/Applications/AnyTerm.app/Contents/MacOS/anyterm",
      "args": ["mcp-serve"]
    }
  }
}
```

```json [Windows (x64)]
{
  "mcpServers": {
    "anyterm": {
      "command": "C:\\Program Files\\AnyTerm\\anyterm.exe",
      "args": ["mcp-serve"]
    }
  }
}
```

```json [Linux (.deb / .rpm)]
{
  "mcpServers": {
    "anyterm": {
      "command": "/usr/bin/anyterm",
      "args": ["mcp-serve"]
    }
  }
}
```

:::

If you also use Data Studio MCP (`@geek-fun/data-studio-mcp`) builds with AnyTerm support, they discover the running desktop bridge automatically.

### Share one tab and verify approval

Host grants and terminal visibility are separate controls. Share terminal output only for the intended SSH tab, then ask your coding agent to run `pwd` on that test host. Open **Agents → Activity**, verify the caller, target host and exact command, deny the first request to confirm rejection works, then retry and approve once.

</DocsSteps>

<DocsFigure src="/anyterm/agents-en.webp" :crop="[1392, 0, 1088, 708]" alt="MCP approval request for pwd" caption="Agents → Activity displays the requesting client, target host, environment and exact command beside Approve and Deny controls." :width="2480" :height="1500" eager />

## Two-layer permission and review model

AnyTerm binds every agent request to its authenticated local caller, target host, runtime session ID and review deadline:

| Scope | What it controls | Safety boundary |
| --- | --- | --- |
| **Host grants** (**Agents → Client access**) | Which saved hosts and capabilities an external client can request. | A read-only policy cannot execute a shell command, even `pwd`. |
| **Per-tab sharing** | Whether an MCP client can read terminal output, inspect files or run checks on a specific open tab. | Unshared tabs remain invisible; closing a tab invalidates its runtime identity. |
| **Command & file review** | Foreground commands (in Ask mode), background commands (`anyterm__run_command` with `background: true`), destructive actions and file replacements. | File replacements check the expected revision; changed files require a fresh read and decision. |
| **Fixed resource checks** | One-time Linux resource sample or a 5-minute scoped grant on that exact target. | Ending sharing, locking the vault, changing targets or clearing tasks immediately revokes the scope. |
| **Remote desktops & vault** | RDP/VNC screens, keyboard/pointer/clipboard and locked vaults. | Agent permissions never grant remote desktop control and can never unlock a locked vault. |

## Trace work, take over or stop all agents

Open **Agents** to monitor and control every agent action across all open hosts:

- **Needs attention**: Filter directly to pending approvals, input requests, expired reviews, failures and uncertain outcomes. Search by host, environment, route, capability, caller or request ID, and expand any row to inspect its event timeline.
- **Take over**: Click **Take over** on a task to immediately block new actions from that caller in the affected terminal, retire pending decisions and jump straight to the original pane so you can finish the job manually.
- **Revoke caller vs Revoke all access**: **Revoke caller** blocks that specific conversation or client session for the current app process. To cut off new client sessions as well, remove host grants under **Client access** or click **Revoke all access** (the global stop persists across restarts; clicking **Resume agent access** later never replays old commands or reopens shared tabs).
- **Background Agent jobs**: Approved background commands return a `job_id` that clients can check or cancel with `anyterm__command_job` (`status` / `cancel`) while the SSH session stays open (up to 6 concurrent jobs, 24-hour cap). Use **Mute jobs 30 min** to silence completion notices while keeping approval prompts visible.

::: warning Verify remote state after cancellation or `Outcome unknown`
Cancelling a background command sends `TERM` and closes the SSH execution channel, which cannot prove that detached child processes exited. If a task ends as **Outcome unknown** or fails mid-flight, inspect the remote process or file state before repeating a command with side effects.
:::

## Local trust boundary

The desktop bridge authenticates local clients with a per-session bearer credential and keeps immutable audit attribution separately from chat history. Clearing finished tasks drops temporary diagnostic grants and the in-memory redacted preview cache (up to 8 reads of `64 KiB` each), while keeping active caller restrictions enforced. Protect your local OS user account: any local process that can read your OS user's discovery credentials shares that local trust boundary.

## Next steps

<DocsCardGrid :cols="2">
  <DocsCard
    title="AI Assistant"
    description="Use the built-in Assistant alongside local MCP clients with shared Command safety rules."
    href="/docs/anyterm/assistant"
    icon="sparkles"
  />
  <DocsCard
    title="Credential vault"
    description="Learn how the local vault protects secrets so MCP clients never see passwords or private keys."
    href="/docs/anyterm/credential-vault"
    icon="shield"
  />
</DocsCardGrid>
