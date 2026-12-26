---
title: "AnyTerm | Remote desktops"
description: "Connect to an existing RDP or VNC service. Choose RDP for a Windows session or VNC to view a shared display on a compatible host."
outline: [2, 3]
---

# Remote desktops

Connect to an existing RDP or VNC service. Choose RDP for a Windows session or VNC to view a shared display on a compatible host.

## Start a desktop session

1. In **Sessions**, choose **+ → Remote desktop** for a one-time connection. To keep the settings, add the protocol to the host card instead.
2. RDP normally uses port 3389 and requires TLS and network-level authentication. VNC normally uses 5900. Ask the administrator for the exact port and security mode.
3. Choose direct access or a saved SSH route to a service on the SSH host’s loopback address. Verify the certificate fingerprint through a trusted channel. Use classic VNC only through SSH or on an isolated network.

<DocsFigure src="/anyterm/desktop-en.webp" :crop="[550, 96, 896, 1037]" alt="Quick connection settings for RDP" caption="The quick connection form exposes the route, RDP account, resolution and view-only switch." :width="1984" :height="1200" eager />

## Share control deliberately

Start in **View only** to observe without taking control. Click the display to capture the keyboard when control is enabled. Press Ctrl + Alt + G to release it.

If someone takes over at the workstation, coordinate with them before reconnecting. Disconnecting a shared SSH route interrupts the desktops that depend on it.

## Related guides

<div class="docs-section-links">

- [Hosts and jump routes](/docs/anyterm/hosts-and-routes)
- [Troubleshooting](/docs/anyterm/troubleshooting)

</div>
