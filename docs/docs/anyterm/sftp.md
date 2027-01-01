---
title: "SFTP File Browser & Remote Editor in AnyTerm"
description: "Browse remote directories alongside an SSH terminal, edit remote files with conflict checks, transfer files directly and guard against target mismatches."
outline: [2, 3]
---

# SFTP and file editing

AnyTerm opens an SFTP workspace directly over your existing authenticated SSH connection, so you can inspect logs, edit service configs and transfer files side by side with your live shell without configuring a separate FTP client.

## Browse and edit a remote file

<DocsSteps>

### Open Files alongside your SSH terminal

From a connected SSH tab, open the split menu and choose **Open Files alongside** (or open Files from the host card or a remote desktop's **Desktop controls**). The remote server must have its SFTP subsystem enabled.

### Confirm the destination header and navigate

Check the effective account, endpoint and path displayed above the directory listing before reading or modifying files. With shell integration active, Files can automatically follow directory changes in your paired SSH pane, and clicking a Unix path in terminal output (such as `/tmp/build.log` or `./src/main.rs:21`) opens it straight in the remote editor.

<DocsFigure src="/anyterm/files-en.webp" alt="SFTP file list on Edge API" caption="The Files header always shows the actual SFTP account and directory alongside your terminal pane." :crop="[1208, 154, 1272, 1280]" :width="2480" :height="1500" eager />

### Edit, save and track transfers

Click any text file to open it in the built-in remote editor, make your change and save. Reopen or inspect the file in your shell to confirm the result. For uploads and downloads, open **Transfers** to monitor progress, cancel active jobs or resolve filename conflicts.

<DocsFigure src="/anyterm/editor-en.webp" :crop="[420, 130, 1640, 1240]" alt="Editing README.md on Edge API" caption="Verify the full remote path and account above the editor before saving changes." :width="2480" :height="1500" />

</DocsSteps>

You can also disable automatic directory following in **Session activity → Settings** if you prefer to keep Files pinned to a log or config directory while navigating freely in your shell.

## Target safety when your shell changes context

Because SFTP always runs over the outer SSH connection, your shell and your SFTP pane can diverge if you move into another machine or container inside the terminal:

- **Nested SSH, `sudo -i` or `docker exec`**: Running a nested login or entering a container changes what your prompt shows, yet the SFTP channel still points at the original SSH host and login account.
- **Automatic mismatch protection**: When shell integration reports an unverified or conflicting target, AnyTerm pauses automatic directory following and warns you before writing so you do not upload or overwrite a file on the wrong host.
- **Opening the right target**: To edit files inside a secondary server, save it as its own host with an SSH jump route rather than trying to redirect SFTP through a nested shell.

::: warning Handle concurrent remote edits carefully
If another operator or process modifies a file on the server while you have it open, reload and compare both versions before saving so you do not overwrite their changes. After an interrupted transfer with an uncertain outcome, check the remote file size and contents before retrying.
:::

## Next steps

<DocsCardGrid :cols="2">
  <DocsCard
    title="Terminal and tmux"
    description="Enable shell markers so Files follows directories and clickable terminal paths open directly."
    href="/docs/anyterm/terminal-and-tmux"
    icon="terminal"
  />
  <DocsCard
    title="Hosts and jump routes"
    description="Configure explicit SSH jump routes when you need SFTP access to private hosts."
    href="/docs/anyterm/hosts-and-routes"
    icon="server"
  />
</DocsCardGrid>
