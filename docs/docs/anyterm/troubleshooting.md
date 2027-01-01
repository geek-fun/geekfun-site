---
title: "Troubleshooting AnyTerm | SSH, Vault, Desktop & MCP"
description: "Diagnose SSH timeouts, macOS Local Network blocks, HOST_KEY_CHANGED errors, vault lock states, SFTP target mismatches, tmux recovery and MCP bridge issues."
outline: [2, 3]
---

# Troubleshooting

When a remote workflow fails, start from the last checkpoint that worked. Network reachability, host-key verification, account authentication, vault unlock, shell integration and MCP permissions fail in distinct ways.

<DocsFigure src="/anyterm/hosts-en.webp" alt="Saved host cards with SSH, RDP and VNC connections" caption="Check the active host address, account, environment badge and route before troubleshooting deeper layers." :width="2480" :height="1500" eager />

## Connection and authentication errors

| Symptom | Likely cause | What to check and do |
| --- | --- | --- |
| **Connection timed out / No route to host** | Wrong address or port, missing VPN/jump host, or macOS Local Network privacy blocking LAN traffic. | Verify the hostname, port (`22` SSH, `3389` RDP, `5900` VNC) and VPN or jump host. On macOS 15+, check **System Settings → Privacy & Security → Local Network** and make sure AnyTerm is allowed. |
| **`HOST_KEY_CHANGED` refusal** | Server was rebuilt, host key rotated, or traffic is being intercepted. | Cancel first. Confirm the new fingerprint with the server administrator via a separate trusted channel. Only if verified, remove that host's old entry from `known_hosts` inside AnyTerm's data directory and reconnect. |
| **Authentication failed** | Wrong username, mismatched Keychain, wrong key passphrase or missing OTP/challenge response. | Confirm the username on the connection. Distinguish an encrypted private key's passphrase from the remote login password. If connecting via a jump host, test the bastion and final target separately. |
| **Vault locked / keychain unlock failed** | OS keychain denied automatic access or Hardened idle lock triggered. | Open **Settings → Credential vault** to retry system unlock or enter your master password. If you forgot the master password on the same device, use **Use Recovery Key** with the matching `.txt` file while `vault.snap` and `vault.meta.json` are still present. |

::: info Data directory & `known_hosts` locations
AnyTerm stores `known_hosts`, `anyterm.db`, `vault.snap` and `vault.meta.json` in:
- **macOS**: `~/Library/Application Support/club.geekfun.anyterm/`
- **Windows**: `%APPDATA%\club.geekfun.anyterm\`
- **Linux**: `~/.local/share/club.geekfun.anyterm/`
:::

## Terminal, SFTP and remote desktop issues

| Symptom | Likely cause | What to check and do |
| --- | --- | --- |
| **Session activity Commands list is empty** | Remote shell does not emit OSC 7/133/633 markers, or full-screen app/multiplexer suppresses them. | Open **Session activity → Settings** and switch from **Automatic** to **Bash 4.4+**, **Zsh**, **Fish** or **PowerShell 7+**, then open a new regular SSH tab. Switch back to **Automatic** if temporary non-login hooks omit `.bash_profile` / `.zprofile` settings. |
| **Files shows the wrong directory or warns on save** | Terminal entered a nested `ssh`, `sudo -i` or `docker exec` session while SFTP stayed on the outer SSH host. | Check the Files header before writing. Create a dedicated host with an SSH jump route for the secondary machine instead of redirecting SFTP through a nested shell. |
| **Lost terminal tab after disconnect** | Ordinary shell exited on transport drop, or server rebooted. | Check **Session activity → tmux** and click **Refresh** to reattach a surviving tmux session. Remember that **Restore and connect** reopens layout geometry and starts ordinary shells fresh without replaying commands. |
| **RDP/VNC blocked by certificate pin or paused** | Planned server certificate rotation, closed shared SSH route, or someone signed in at the physical console. | For planned rotation, verify the new SHA-256 fingerprint independently, remove the old pin under **Certificates** and reconnect. For a local console takeover, coordinate with the local user before reconnecting. |
| **Garbled box-drawing, CJK or emoji width** | Missing patched font or older remote program expecting legacy Unicode widths. | Pick a patched Nerd Font or Powerline monospace font in **Settings → Terminal settings**, or switch from Unicode 15 grapheme clusters to Unicode 15 without clustering or Unicode 6 and open a new pane. |

## AI Assistant and MCP bridge issues

| Symptom | Likely cause | What to check and do |
| --- | --- | --- |
| **MCP client cannot connect to AnyTerm** | AnyTerm desktop app is closed, bridge is disabled or `mcp-serve` path is wrong. | Keep AnyTerm open, verify **Agents → Client access** is enabled and check that the `command` points to the actual installed executable with `["mcp-serve"]` as its sole argument. |
| **Agent request rejected or ignored** | Missing host grant, tab not shared, blocked by **Command safety**, or **Revoke all access** is active. | Inspect the event timeline in **Agents → Activity**. Confirm the host capability is granted, the target tab is shared, the vault is unlocked and global agent access is not paused. |
| **Task shows `Outcome unknown`** | SSH channel dropped or cancellation ran while remote command state could not be confirmed. | Inspect the remote process, log or file state manually before retrying any command that modifies state. |

## Report a bug safely

If an issue persists, open an issue on [GitHub Issues](https://github.com/geek-fun/AnyTerm/issues) and include:
- AnyTerm version (from **Settings → About**) and operating system
- Route type (direct SSH, jump host, local shell/WSL, RDP/VNC direct or tunneled, MCP)
- Exact step where behavior diverged and sanitized error text

Always remove passwords, private keys, Recovery Keys, API tokens, real internal hostnames/IPs and unfiltered terminal logs before posting.

## Next steps

<DocsCardGrid :cols="2">
  <DocsCard
    title="First SSH connection"
    description="Walk through clean host creation, authentication methods and fingerprint verification."
    href="/docs/anyterm/first-ssh-connection"
    icon="terminal"
  />
  <DocsCard
    title="Credential vault"
    description="Review Standard vs Hardened unlock rules, Recovery Key verification and local files."
    href="/docs/anyterm/credential-vault"
    icon="shield"
  />
</DocsCardGrid>
