---
title: "Hosts, Jump Routes & Port Forwarding in AnyTerm"
description: "Organize multiple accounts and protocols under one host, import OpenSSH or PuTTY configs safely, chain SSH jump hosts and configure SSH port forwarding."
outline: [2, 3]
---

# Hosts and jump routes

Most production machines need more than one way in: a read-only diagnostic user, a deployment account, an SFTP channel or a VNC/RDP desktop. In AnyTerm, you save each physical or virtual machine once as a **Host**, then attach independent **SSH**, **RDP** and **VNC** connections to it.

Clicking a host card's name opens its details without connecting. Protocol buttons on the card let you launch SSH, RDP or VNC directly, or pick between accounts and already-open sessions when a protocol has more than one entry.

<DocsFigure src="/anyterm/connections-en.webp" :crop="[480, 205, 1024, 790]" alt="Account and protocol settings for a host" caption="One host record can hold multiple SSH accounts alongside RDP or VNC connections, each with independent credentials and routes." :width="1984" :height="1200" eager />

## Import existing hosts safely

Instead of retyping an existing fleet, open **Hosts → + → Import hosts** to preview entries before anything is added:

| Source | What AnyTerm imports | What stays untouched |
| --- | --- | --- |
| **AnyTerm JSON (v1 or unified v2)** | Hosts, connections, OS labels, groups, tags, markers and jump routes. | Credentials stay on the source machine; relink Keychains after import. |
| **OpenSSH (`~/.ssh/config`)** | Named aliases, address, user, port, first usable identity path, keepalive interval and static `Include` files. | Never modifies `~/.ssh/config`. Skips inline commands and environment assignments that may embed secrets. |
| **PuTTY (Windows Registry or `.reg`)** | Saved session hostnames, ports, users and route settings. | Private keys and passwords must be linked to local Keychains or verified key paths. |

When importing from a large configuration, filter the preview list and use **Select all matches** to add filtered entries without losing selections you already made. Make sure to include any bastion or jump hosts referenced by the targets you pick, and review unsupported OpenSSH directives shown as text notes.

## Organize multiple accounts and protocols

Open any saved host by clicking its name and add additional connections for that machine:

1. **Separate privilege levels**: Keep a read-only SSH account and a deployment account on the same host card, labeled clearly by purpose and environment (for example `production` vs `staging`).
2. **Reuse named Keychains**: Store shared SSH keys, passwords or OTP seeds once in Keychains and point connections to them. Updating the secret in Keychains updates every referencing connection automatically.
3. **Search by system and tags**: Search in **Hosts** matches host names, addresses, detected operating systems and tags, including tags collapsed behind a count badge.

## Chain SSH jump hosts

To reach a server on a private network without exposing it to the internet, configure its SSH connection to route through one or more saved SSH jump hosts:

1. Save and test your bastion or jump host first so its host key fingerprint is verified.
2. In the private target's SSH settings, select the saved SSH connections in the exact order you traverse them.
3. Connect and inspect the session header or **Connection details** to verify the ordered route and final account before running commands.

::: info Jump access vs target login
A jump host only provides network transport to the next hop; it does not grant authentication rights on the destination server. If the bastion connects cleanly but the target refuses login, check the destination account's username, authorized key or OTP requirement separately.
:::

## Configure SSH port forwarding

AnyTerm supports SSH port-forwarding rules directly on saved SSH connections so you can expose remote internal services (such as an admin dashboard, Prometheus endpoint or internal database port) over an authenticated SSH channel without running a separate terminal command.

Before you close a shared SSH session that carries active port forwards, tunneled remote desktops, SFTP panes or MCP shares, AnyTerm warns you and lists every dependent session so you do not drop active tunnels unexpectedly.

## Export and share host structures

Use **Export hosts** to write a unified JSON inventory containing host metadata, protocol connections, groups, tags and jump routes. Because passwords, private keys and OTP seeds are never written into the export file, you can safely move host definitions to a new machine or share team server lists, then link local Keychains and verify local key file paths on the destination computer.

## Next steps

<DocsCardGrid :cols="2">
  <DocsCard
    title="Terminal, local shells and tmux"
    description="Combine remote SSH tabs with local shells, mixed split panes and resilient tmux sessions."
    href="/docs/anyterm/terminal-and-tmux"
    icon="terminal"
  />
  <DocsCard
    title="Remote desktops (RDP & VNC)"
    description="Tunnel VNC or RDP desktops through a saved SSH connection without opening a local listening port."
    href="/docs/anyterm/remote-desktop"
    icon="monitor"
  />
</DocsCardGrid>
