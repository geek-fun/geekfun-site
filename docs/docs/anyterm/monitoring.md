---
title: "AnyTerm | Monitoring"
description: "Compare load across SSH hosts, then inspect a single machine without opening an interactive terminal for every server."
outline: [2, 3]
---

# Monitoring

Compare load across SSH hosts, then inspect a single machine without opening an interactive terminal for every server.

## Watch a set of machines

1. On a host card, open the actions menu and choose **Watch host**. Repeat for the SSH hosts you want to compare.
2. Open **Monitoring**, choose a refresh interval and select **Start monitoring**. Respond to connection prompts and allow time for several samples.
3. Choose the row of a busy host. Compare CPU with memory, disk and network activity over the same time range.

<DocsFigure src="/anyterm/monitor-en.webp" alt="CPU history and metrics for four hosts" caption="The selected server’s history appears above the comparison table." :width="2480" :height="1500" eager />

## Interpret gaps

Check the time of the last sample before treating a low value as recovery. A paused or failed collection leaves a gap in your evidence. Pause polling when you finish.

If one host stops reporting, test its SSH route and credentials, then verify that the account may run remote commands. An interactive shell alone does not confirm that the required commands are available.

## Related guides

<div class="docs-section-links">

- [First SSH connection](/docs/anyterm/first-ssh-connection)
- [Troubleshooting](/docs/anyterm/troubleshooting)

</div>
