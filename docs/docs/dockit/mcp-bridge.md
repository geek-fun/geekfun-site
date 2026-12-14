---
title: Set Up DocKit's Local MCP Bridge
description: Start and troubleshoot the DocKit MCP bridge, connect a coding assistant through Data Studio Agent, and control database access with AI permissions.
---

# Set up the local MCP bridge

Sign in to DocKit with an account that has Ultimate access. The [Data Studio Agent MCP package](/docs/data-studio-agent/) lets your coding assistant use your saved MongoDB, DynamoDB, and search database connections.

The bridge listens locally on `127.0.0.1`. It checks the `Host` header and rejects requests with an `Origin` header. For each session, DocKit writes the authentication token to `mcp-discovery.json` (mode `0600` on Unix). The MCP package reads this file automatically to authenticate requests.

You'll need `@geek-fun/data-studio-mcp` `>= 0.1.15` for DocKit `>= 2.1.0`.

## Connect a client

1. Save and test a database connection in DocKit. Open **Settings → MCP Bridge** and check for **Running on port**. Use **Restart Bridge** if it is stopped. **Auto-start** starts the bridge when DocKit launches.
2. In **Default AI permissions**, choose **Read** if you only want schema inspection and read queries. Check the [per-connection permissions](/docs/dockit/ai-permissions) for the saved connection as well.
3. Follow the [Data Studio Agent quick start](/docs/data-studio-agent/quick-start) to register the MCP package with your coding assistant. Start with a request to list accessible connections and describe the schema of a development database.

## When the client cannot see a connection

- Check that DocKit is running and its session is eligible. Closing the main window keeps DocKit and the bridge running in the tray. Choosing **Quit** stops them.
- Check **MCP Bridge** status for the actual listening port. Leave **Port** empty for automatic selection. Restart the bridge after changing the port. If you pin `DOCKIT_MCP_PORT`, it must match the running port in `mcp-discovery.json` or the shim withholds the token.
- If the bridge returns HTTP `401`, update your MCP client config to `npx -y @geek-fun/data-studio-mcp@latest` (minimum `0.1.15`) or clear the `npx` cache, then restart your client.
- If the bridge runs but a connection is missing, check its [effective AI permissions](/docs/dockit/ai-permissions). The client’s connection list includes only connections that allow at least one AI action. If a tool is denied, review the action-level permission and database account privileges.
