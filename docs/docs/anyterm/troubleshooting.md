---
title: "AnyTerm | Troubleshooting"
description: "Start with the last successful step. A reachable server, an authenticated account and a live shell are different checkpoints."
outline: [2, 3]
---

# Troubleshooting

Start with the last successful step. A reachable server, an authenticated account and a live shell are different checkpoints.

## Before login

1. **Connection timeout** · Verify the port and address, then check the required VPN or jump host. An internal hostname may only resolve on the approved network.
2. **Host key changed** · Cancel. Confirm a rebuild or key rotation and obtain the new fingerprint independently. Keep the existing trust record until the change is verified.
3. **Authentication failed** · Check the username and selected keychain. For an encrypted key, distinguish its passphrase from the remote account password. Check whether the server expects an additional challenge.

<DocsFigure src="/anyterm/hosts-en.webp" alt="Saved host cards with SSH, RDP and VNC connections" caption="Check the account and route in the header before investigating an application error." :width="2480" :height="1500" eager />

## After login

An empty command list can indicate missing shell markers. For missing files, compare the SFTP destination with the host in the prompt. For a lost tmux tab, refresh the server’s session list before starting another job.

When reporting a problem, include the app version, OS, route type, step and sanitized error. Omit passwords, host addresses, private keys, tokens and unfiltered terminal logs.

## Related guides

<div class="docs-section-links">

- [First SSH connection](/docs/anyterm/first-ssh-connection)
- [Terminal and tmux](/docs/anyterm/terminal-and-tmux)

</div>
