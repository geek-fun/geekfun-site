---
title: "Terminal Sessions, Local Shells & tmux Recovery in AnyTerm"
description: "Work in full xterm.js SSH and local WSL terminals, inspect command exit blocks with shell integration, customize fonts and reattach remote tmux sessions."
outline: [2, 3]
---

# Terminal and tmux

Every terminal pane in AnyTerm runs a full interactive PTY session backed by `xterm.js`, supporting full-screen programs (`vim`, `neovim`, `htop`, `btop`, `less`, `man`), colors, tab completion, search, per-pane command drafts and configurable keyboard shortcuts.

You can combine SSH sessions, local terminals, SFTP Files and RDP or VNC desktops inside one global tab strip and resizable split tree (`SSH + Files`, `SSH + RDP`, `Local + Remote`), and swap, maximize or detach panes without dropping live connections.

## Local shells and Windows WSL

Alongside remote SSH tabs, open local shells directly from **New session** to run local scripts, Git commands or container tools in the same split workspace. On Windows, AnyTerm automatically discovers installed WSL distributions so you can open a WSL shell beside production SSH panes without switching apps.

## Inspect command results with shell integration

Open **Session activity** beside Find in an SSH pane to inspect recent command blocks, elapsed time and exit codes.

<DocsSteps>

### Choose a shell integration mode

Open **Session activity → Settings → Shell on this host**. By default, **Automatic** keeps your normal login shell and reads existing OSC 7, 133 and 633 markers. If **Commands** stays empty, switch to **Bash 4.4+**, **Zsh**, **Fish** or **PowerShell 7+** (`pwsh`) and open a new regular SSH tab.

### Review command blocks and output

Run a command and open **Commands**. Select the active pane to see up to 100 recent command blocks with timing, exit status and a bounded excerpt of visible output. Click any recognized Unix path (such as `/tmp/build.log` or `./src/main.rs:21`) to open it directly in the remote SFTP editor.

<DocsFigure src="/anyterm/activity-en.webp" :crop="[664, 228, 1152, 1044]" alt="Failed health check in Session activity" caption="Command blocks record exit status and duration. Click Review with AI on a failed block to prepare a redacted excerpt." :width="2480" :height="1500" eager />

### Use host-scoped history suggestions

With command history enabled at an integrated prompt, type at least two visible characters to see suggestions drawn from recent and frequent commands on that saved host. Press <kbd>Alt</kbd>+<kbd>Right</kbd> (<kbd>Option</kbd>+<kbd>Right</kbd> on macOS) or click the hint to accept it, or press <kbd>Escape</kbd> to dismiss.

</DocsSteps>

::: info How temporary shell hooks behave
Selecting an explicit shell (**Bash 4.4+**, **Zsh**, **Fish** or **PowerShell 7+**) starts an interactive non-login shell with temporary hooks and leaves your startup files untouched. Because it is non-login, `PATH` entries defined only in `.bash_profile`, `.zprofile` or Fish `status is-login` blocks may not load. Choose **Automatic** to preserve the normal login environment, or **Off** to disable markers, suggestions and clickable path links for that host.
:::

## Customize terminal rendering and AI CLI input

Open **Settings → Terminal settings** to tune readability and interactive CLI compatibility:

- **Fonts and Nerd Font symbols**: Select any monospace font installed on your computer (including patched Nerd Font or Powerline faces) and preview spacing live. Changes apply to open panes without reconnecting.
- **Contrast and color palettes**: Keep minimum contrast at `1` for original theme colors, or raise it to make dim ANSI colors easier to read. Imported palettes remain selectable per light and dark theme.
- **Unicode width mode**: New terminals use Unicode 15 grapheme clusters for CJK text and emoji. If an older remote program assumes legacy widths, switch to Unicode 15 without clustering or Unicode 6 and open a new pane.
- **Input highlighting**: Enable **Highlight commands as I type** in **Session activity → Settings** to color plain echoed input at recognized prompts.
- **Multi-line prompts for AI CLIs**: When running Claude Code, Codex CLI or Gemini CLI with bracketed paste enabled, press <kbd>Shift</kbd>+<kbd>Enter</kbd> to insert a line break without submitting. For longer commands, compose in **Command Mode**, review the text and click **Insert**.

## Keep long tasks alive with tmux

Ordinary shells terminate when the SSH transport drops. For long builds, migrations or remote coding agents, run them inside `tmux` on the server:

1. Ensure `tmux` is installed on the remote host.
2. Open **Session activity → tmux** and click **New tmux session** (or **Refresh** and click **Attach** on an existing session without detaching other clients).
3. With default tmux bindings, press <kbd>Ctrl</kbd>+<kbd>B</kbd>, then <kbd>D</kbd> to detach while leaving the process running.

<DocsFigure src="/anyterm/tmux-en.webp" :crop="[660, 410, 1160, 680]" alt="Detached tmux session named build" caption="Refresh the remote tmux list after reconnecting and click Attach to resume the exact session." :width="2480" :height="1500" />

Before reattaching, AnyTerm verifies the remote tmux server PID, session ID and creation timestamp so it never silently attaches to a reused session name. If a connection drops unexpectedly, AnyTerm performs one automatic retry for an intact tmux tab unless you changed the saved endpoint, route or credentials.

## Restore workspace layouts on restart

When you reopen AnyTerm, **Restore and connect** on **Hosts** restores your previous tab strip, mixed split trees, split ratios and focus:

- **Verified tmux sessions** reattach automatically.
- **Ordinary shells** start fresh and offer an explicit **Return to directory** button when a verified directory was recorded, without automatically executing shell commands from a snapshot.
- **Safety boundaries**: The local layout snapshot excludes secrets, scrollback, clipboard contents, desktop frames and active MCP shares. Remote desktops ended by a local console takeover are never auto-reconnected. Click **Discard** to drop the snapshot, or disable startup restore in **Session activity → Settings**.

## Next steps

<DocsCardGrid :cols="2">
  <DocsCard
    title="SFTP and file editing"
    description="Follow your terminal's directory in a split SFTP pane and edit files safely."
    href="/docs/anyterm/sftp"
    icon="folder"
  />
  <DocsCard
    title="AI Assistant"
    description="Send a redacted failed command block to your configured model and inspect suggested fixes."
    href="/docs/anyterm/assistant"
    icon="sparkles"
  />
</DocsCardGrid>
