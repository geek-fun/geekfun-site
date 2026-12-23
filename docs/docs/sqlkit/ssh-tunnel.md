---
title: "SSH tunnels and proxy connections | SqlKit"
description: "Configure a direct or multi-hop SSH tunnel to a database in SqlKit. Review authentication options, proxy settings and common connection issues."
outline: [2, 3]
---

# SSH tunnels, multi-hop chains & proxy support

<DocsBadge variant="ultimate">Ultimate</DocsBadge>

Use an SSH tunnel when your database runs inside a private VPC, corporate subnet, or behind one or more bastion hosts. SqlKit runs a built-in Rust SSH client that opens a local loopback forwarding socket (`127.0.0.1` on an ephemeral port) and routes database traffic through one or more bastions to the target database.

<DocsFlowDiagram variant="ssh-tunnel" />

## Supported tunnel and proxy modes

| Mode | Availability | When to use |
| --- | --- | --- |
| SSH tunnel (single-hop or multi-hop) | Supported (Ultimate) | You have SSH access to a bastion, jump host, or database server that can reach the database. |
| OS System Proxy (`http://` CONNECT, hop 0) | Supported with SSH (Ultimate) | Outbound SSH to your first bastion must pass through your operating system's HTTP CONNECT proxy. Must be paired with at least one SSH hop. |
| Standalone SOCKS5 / HTTP proxy (without SSH) | Not supported | SqlKit does not route raw database TCP traffic through a standalone SOCKS5 or HTTP proxy layer without an SSH bastion. |
| HTTP tunnel (server-side web script) | Not supported | SqlKit does not include a server-side HTTP or PHP tunneling script. |
| File-based databases (SQLite, SQLCipher, DuckDB) | Local files only | File-based engines always open local files directly and ignore SSH transport layers. |

::: info Outbound HTTP proxy for AI and downloads
SqlKit's per-provider proxy setting under **Settings → AI** (`None`, `System`, or `Manual`) applies to outbound HTTP requests (such as LLM API calls), not to database driver connections.
:::

## Create a reusable SSH profile

Manage shared SSH profiles from the **Connections** page (**Add SSH Profile**), or create one inline while editing any database connection under **Advanced → SSH Tunnel** (`+`). One profile can be attached to multiple database connections, and updating it applies to every connection that references it.

| Field | Description |
| --- | --- |
| Profile Name | Label shown in tunnel chains and the profile selector |
| SSH Host | Bastion hostname, IP address, or a `Host` alias from `~/.ssh/config`. At connect time, SqlKit resolves `HostName`, `Port`, `User`, and `IdentityFile` from `~/.ssh/config` for any fields left blank or default (wildcards and `Include` directives are skipped). |
| SSH Port | Bastion SSH port (default `22`) |
| Username | SSH login user on the bastion |
| Authentication Method | Choose **Password**, **Private Key**, or **SSH Agent**. For a private key, browse to the file and enter the passphrase if it has one. The agent can use `$SSH_AUTH_SOCK` or a custom socket path. Windows also supports the built-in OpenSSH agent and Pageant. SqlKit tries SSH `none` authentication first for gateways that allow access without credentials. |

Built-in runtime defaults apply automatically to every SSH hop: a `10s` connect timeout and a `30s` SSH keepalive heartbeat to prevent idle tunnels from being dropped by NAT gateways or firewalls.

Before attaching a profile to a database, click **Test Connection** in the SSH profile dialog. This checks whether SqlKit can reach that bastion and sign in.

<DocsFigure src="/sqlkit/ssh.webp" alt="SqlKit’s West Coast Bastion profile with SSH Agent selected and a Test Connection button." caption="With SSH Agent selected, SqlKit uses the socket in SSH_AUTH_SOCK by default." :width="2944" :height="1952" />

## Verify the SSH host key {#host-key}

The first time you connect to a bastion, SqlKit saves its host key fingerprint. Each time you reconnect, SqlKit checks the key before signing in. The **SSH host key** section in the profile shows the saved fingerprint or a note that SqlKit will save it on first connection.

If the fingerprints don't match, SqlKit blocks the connection and reports a host key change. Ask your administrator whether the server was rebuilt or the key was rotated. Once you've verified the change, select **Clear fingerprint** under **SSH host key** in the profile. Confirm and reconnect.

## Attach hops and optional System Proxy

<DocsSteps>

### Enter the database address as the final hop sees it

In the database connection's **Basic** tab, enter the database **Host** and **Port** as reachable from the last bastion in your chain. If PostgreSQL runs on an internal RDS endpoint (`prod-db.internal:5432`) or on the bastion itself (`127.0.0.1:5432`), enter that internal address; the bastion's public IP belongs in the SSH profile.

### Attach one or more SSH profiles

Switch to **Advanced → SSH Tunnel** and pick a saved profile from the dropdown, or click `+` to create a new one. To chain multiple bastions (such as a corporate jump host into a VPC bastion), add each SSH profile in hop order.

### Optional: attach OS System Proxy as hop 0

If your operating system has an HTTP proxy configured, SqlKit detects it automatically (honoring `NO_PROXY` and OS proxy bypass lists) and shows a **System Proxy** banner in the SSH Tunnel panel. Click **Add** to pin it as hop `0` ahead of your first SSH bastion.

SqlKit reads the proxy URL from the OS at connect time and does not store it in the connection record. Only `http://` HTTP CONNECT proxies are supported for SSH chaining, and System Proxy requires at least one SSH hop in the chain.

### Reorder hops and inspect the route

Drag hops by their handle, or use the up and down arrow buttons, to reorder the chain. SqlKit displays a live route preview (`System Proxy → Hop 1 → Hop 2 → Database`) so you can check the forwarding path before connecting.

<DocsFigure src="/sqlkit-ssh-tunnel-ui.png" alt="SqlKit Edit Connection Advanced tab showing SSL/TLS Mode, SSH Tunnel hop selector, detected OS System Proxy Add banner, draggable hop card, live route preview, and AI permissions" caption="The Advanced tab pairs reusable SSH tunnel hops and OS System Proxy detection with a live route preview alongside SSL/TLS and AI permissions." :width="3034" :height="2266" />

### Test and save the connection

To test the route without logging in to the database, click **Test SSH route** in the **SSH Tunnel** header. SqlKit goes through the system proxy if you've attached one, then signs in to each SSH host in order.

To check the database login and TLS settings too, click **Test Connection** in the database dialog. SqlKit opens the full SSH chain and binds a local forwarding socket for the test.

</DocsSteps>

::: tip Reusing, detaching, and converting legacy tunnels
Detaching an SSH profile from a connection only removes it from that connection's chain. The shared profile stays available for other connections.

If you have an older connection with an inline (connection-only) SSH configuration, you can keep editing it directly (including importing host entries from `~/.ssh/config`) or click **Convert to Profile** to promote it into a reusable profile for multi-hop chains.
:::

## Tunnel behavior and current limitations

- Local forwarding listeners always bind to `127.0.0.1` on an OS-assigned ephemeral port. Custom fixed local ports and `0.0.0.0` LAN exposure are not available in the UI.
- Connections with the same SSH hops and destination `host:port` share a forwarding route and a single tunnel. SqlKit reconnects automatically if the tunnel drops.
- SqlKit follows the trust-on-first-use model. It saves fingerprints in its app data directory without prompting and doesn't read `~/.ssh/known_hosts`. If a key changes, the connection stays blocked until you verify the change and [clear the saved fingerprint](#host-key).

## Plan behavior (Community downgrade)

If you configured SSH tunnels under Ultimate and later use SqlKit while signed out or on Community, SqlKit keeps your saved SSH profiles and chains intact without deleting them. Connection attempts skip the SSH tunnel and warn you that SqlKit is connecting directly.

## Diagnose SSH tunnel failures

| Symptom | What to check |
| --- | --- |
| SSH profile test times out | Check your VPN and make sure you can reach the bastion's host and port from your network. If your company routes outbound SSH through an HTTP CONNECT proxy, attach **System Proxy** to the database connection. |
| System Proxy shows "not detected" or fails | Confirm an `http://` proxy is active in your OS network settings and that your first bastion host is not listed in `NO_PROXY` or the OS bypass list. SOCKS proxy URLs are not supported for hop 0. If no OS proxy applies at connect time, SqlKit falls back to a direct connection to hop 1. |
| First hop passes, but database `Test Connection` fails | The profile test checks one bastion. Run **Test SSH route** to check every hop without connecting to the database. If all hops pass, check whether the last bastion can reach the host and port in **Basic**. Check the security groups and look for `AllowTcpForwarding yes` in `sshd_config`. |
| SqlKit reports that the host key changed | The bastion's key differs from the one saved on the first connection. Ask your administrator whether the server was rebuilt or the key was rotated. Once you've verified the change, [clear the saved fingerprint](#host-key) and reconnect. |
| `~/.ssh/config` alias does not resolve | Check that the `Host` block uses an exact alias (wildcard patterns like `*` and `Include` directives are ignored) and that the file is readable at `~/.ssh/config`. |
| SSH agent authentication fails | Make sure the agent has your key loaded. On macOS or Linux, run `ssh-add -l`. On Windows, check that the OpenSSH agent service or Pageant is running. If you've overridden `$SSH_AUTH_SOCK`, check your custom socket path. |
| TLS certificate hostname mismatch over tunnel | The tunnel forwards TCP through `127.0.0.1`, while the database still presents its own TLS certificate. Verify the hostname in **Basic** matches the certificate SAN/CN, or use `verify-ca` with your CA certificate if connecting by internal IP. |
| SqlKit attempts a direct connection | Check **Settings → General → Account & Plan** to confirm Ultimate is active, and confirm the target engine is not a file-based database (SQLite, SQLCipher, DuckDB). |

## Next steps

<DocsCardGrid :cols="2">
  <DocsCard title="Connections & TLS" description="Configure SSL/TLS modes, custom CA certs, and Connection Guardian." href="/docs/sqlkit/connect-to-database" icon="server" />
  <DocsCard title="AI permissions & safety" description="Keep production tunneled connections read-only or No Access for AI." href="/docs/sqlkit/ai-permissions" icon="shield" />
</DocsCardGrid>
