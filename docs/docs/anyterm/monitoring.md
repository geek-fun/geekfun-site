---
title: "SSH Host Monitoring in AnyTerm"
description: "Build a watchlist of SSH hosts, compare CPU, memory, disk and network load side by side, inspect single-host history and interpret polling gaps accurately."
outline: [2, 3]
---

# Monitoring

When an incident spans several machines, opening an interactive shell on every server just to run `top` or `df` slows down triage. AnyTerm's **Monitoring** view collects lightweight resource snapshots over your existing SSH connections so you can compare load across a watchlist and drill straight into the busy host.

## Build a watchlist and compare hosts

<DocsSteps>

### Add SSH hosts to your watchlist

In **Hosts**, open the actions menu on a host card and choose **Watch host** (or star favorites to keep key servers grouped together). Repeat for each SSH server you want to compare.

### Start polling and pick an interval

Open **Monitoring**, select a refresh interval that fits your triage window and click **Start monitoring**. Respond to any passphrase, OTP or host-key prompts, then give the dashboard a few polling cycles to build a baseline.

### Drill into a specific host

Click any row in the comparison table to plot that machine's history above the table. Compare CPU, memory, disk and network trends over the same time window, then jump directly into an SSH shell or SFTP Files pane for that server if you need to inspect logs or processes.

</DocsSteps>

<DocsFigure src="/anyterm/monitor-en.webp" alt="CPU history and metrics for four hosts" caption="Compare load across watched SSH servers in the table and select any host to view its recent metric history." :width="2480" :height="1500" eager />

## Interpret timestamps and polling gaps

Reading monitoring charts accurately matters just as much as collecting them:

- **Verify the last sample time**: Always check when the latest sample arrived before treating a flat or low chart as recovery. A paused collector, dropped VPN or hung SSH channel leaves a gap rather than a real zero.
- **Pause when finished**: Click **Pause** once your investigation ends so AnyTerm does not keep polling production machines unnecessarily in the background.
- **Check non-interactive command rights**: If one host stops reporting while its interactive shell still opens, verify its SSH route, credentials and whether the login account is allowed to run standard read-only system commands over SSH exec channels.

::: tip Monitoring needs no server-side agent
Because AnyTerm reads metrics over your configured SSH connection and route, you do not need to install a daemon or open extra firewall ports on watched servers.
:::

## Next steps

<DocsCardGrid :cols="2">
  <DocsCard
    title="Terminal and tmux"
    description="Jump from a busy host in Monitoring into an interactive SSH shell or tmux session."
    href="/docs/anyterm/terminal-and-tmux"
    icon="terminal"
  />
  <DocsCard
    title="Troubleshooting"
    description="Diagnose missing samples, network timeouts and SSH authentication issues."
    href="/docs/anyterm/troubleshooting"
    icon="wrench"
  />
</DocsCardGrid>
