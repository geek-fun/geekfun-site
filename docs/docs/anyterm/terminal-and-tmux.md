---
title: "AnyTerm | Terminal and tmux"
description: "Use shell markers to review failed commands. Run longer interactive work inside a remote tmux session if you expect the connection to drop."
outline: [2, 3]
---

# Terminal and tmux

Use shell markers to review failed commands. Run longer interactive work inside a remote tmux session if you expect the connection to drop.

## Inspect a command

1. Open **Session activity → Settings** in an SSH pane. Automatic reads existing shell markers. If commands are missing, choose Bash 4.4+, Zsh or Fish and open a new regular SSH tab.
2. Run a check and open **Commands**. Select the active pane to see its recent command blocks, elapsed time and exit status where reported.
3. At an integrated prompt, type two characters with history enabled. Use Alt + Right (Option + Right on Mac) to accept a suggestion or Escape to dismiss it.

<DocsFigure src="/anyterm/activity-en.webp" :crop="[664, 228, 1152, 1044]" alt="Failed health check in Session activity" caption="An exit code of 1 identifies a failed check. Review its output before sharing it." :width="2480" :height="1500" eager />

## Keep work running with tmux

Install tmux on the remote machine first. In **Session activity → tmux**, create a new session, then start your build or coding agent inside it. With default bindings press Ctrl+B, then D to detach. Reconnect, refresh the list and choose **Attach**.

<DocsFigure src="/anyterm/tmux-en.webp" :crop="[660, 410, 1160, 680]" alt="Detached tmux session named build" caption="Select Attach next to build to return to the existing session." :width="2480" :height="1500" />

**Restore and connect** reopens the layout. Ordinary shells start fresh. A reboot may end tmux sessions too. If the prompt behaves differently with temporary shell hooks, switch back to Automatic and reopen the terminal.

## Related guides

<div class="docs-section-links">

- [SFTP and file editing](/docs/anyterm/sftp)
- [Assistant](/docs/anyterm/assistant)

</div>
