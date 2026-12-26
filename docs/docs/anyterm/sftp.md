---
title: "AnyTerm | SFTP and file editing"
description: "Browse files over your existing SSH connection. Confirm the actual SFTP account and path before uploading or saving."
outline: [2, 3]
---

# SFTP and file editing

Browse files over your existing SSH connection. Confirm the actual SFTP account and path before uploading or saving.

## Edit a remote file

1. From a connected SSH terminal, open the split menu and choose **Open Files alongside**. The server must provide an SFTP subsystem.
2. Enter a directory you can read. Compare the file target above the listing with the terminal. Open a small text file in the remote editor.

<DocsFigure src="/anyterm/files-en.webp" alt="SFTP file list on Edge API" caption="Check the account above the path. The demo account is browsing /srv/edge." :crop="[1208, 154, 1272, 1280]" :width="2480" :height="1500" eager />

3. Make a change in a test file, save, then reopen it to confirm. For a transfer, check **Transfers** for progress and any decision about conflicts.

<DocsFigure src="/anyterm/editor-en.webp" :crop="[420, 130, 1640, 1240]" alt="Editing README.md on Edge API" caption="Confirm the full path and account above the editor before saving." :width="2480" :height="1500" />

## When the terminal changes machines

Following a directory depends on shell markers. After a nested SSH login or container switch, Files can still point to the original server. A prompt alone cannot redirect the transfer. Open a separate connection for the new target.

If another process edited the file, reload and compare both versions before saving. For an uncertain transfer result, verify the destination before retrying.

## Related guides

<div class="docs-section-links">

- [Terminal and tmux](/docs/anyterm/terminal-and-tmux)
- [Hosts and jump routes](/docs/anyterm/hosts-and-routes)

</div>
