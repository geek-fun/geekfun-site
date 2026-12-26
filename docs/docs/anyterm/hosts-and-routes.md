---
title: "AnyTerm | Hosts and jump routes"
description: "Keep multiple accounts on one host and make the route explicit. For private servers, obtain an approved network path or jump host first."
outline: [2, 3]
---

# Hosts and jump routes

Keep multiple accounts on one host and make the route explicit. For private servers, obtain an approved network path or jump host first.

## Import or add connections

1. Open **Hosts → + → Import hosts**. Preview an AnyTerm JSON export, named OpenSSH aliases or a PuTTY export. Review the proposed addresses before selecting entries.
2. Include jump hosts referenced by your targets. Check key file paths on this computer and relink saved credentials. Unsupported OpenSSH options may need manual review.
3. Open the host card by name and add the other accounts or desktop protocols. Label connections by purpose, for example deployment and read-only support.

<DocsFigure src="/anyterm/connections-en.webp" :crop="[480, 205, 1024, 790]" alt="Account and protocol settings for a host" caption="An SSH login and a VNC connection share a machine but have independent settings." :width="1984" :height="1200" eager />

## Check the route

For a private destination, select the saved SSH connections in the order you traverse them. Verify each hop’s identity. Check the final account and route in Sessions before running commands.

A jump host gives a route to a target. It does not grant login rights there. If the gateway connects but the destination refuses a login, check the final account separately.

## Related guides

<div class="docs-section-links">

- [First SSH connection](/docs/anyterm/first-ssh-connection)
- [Remote desktops](/docs/anyterm/remote-desktop)

</div>
