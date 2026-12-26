---
title: "AnyTerm | MCP permissions"
description: "Give an external coding agent access to one test host through the local MCP bridge. Host grants and permission to read terminal output are separate."
outline: [2, 3]
---

# MCP permissions

Give an external coding agent access to one test host through the local MCP bridge. Host grants and permission to read terminal output are separate.

## Connect a local client

1. In **Agents → Client access**, enable the bridge and grant only the required capabilities for a test connection. Keep the desktop application running.
2. For a client that supports stdio, set the command to the installed AnyTerm executable and pass `mcp-serve` as its sole argument. Use the actual executable path. Do not include SSH secrets in the client configuration.
3. Share terminal output only for the intended tab. Ask the client to request `pwd` on the test host. In **Agents → Activity**, verify the client, target and command. Deny the first request, then retry and approve once.

<DocsFigure src="/anyterm/agents-en.webp" :crop="[1392, 0, 1088, 708]" alt="MCP approval request for pwd" caption="The review panel shows the local client, target and exact command beside the approval controls." :width="2480" :height="1500" eager />

## Revoke and verify

Stop sharing the tab and remove the host grant. Request the same action again and confirm it cannot run under the old permission. Check the activity record for the decision.

For an approved background command, keep SSH connected. Follow it under **Agent jobs** and verify the remote process state after cancelling. A detached child process may continue.

## Related guides

<div class="docs-section-links">

- [Assistant](/docs/anyterm/assistant)
- [Credential vault](/docs/anyterm/credential-vault)

</div>
