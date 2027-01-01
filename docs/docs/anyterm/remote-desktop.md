---
title: "RDP & VNC Remote Desktops in AnyTerm"
description: "Connect to RDP and VNC desktops directly or over SSH, pin TLS certificates locally, enforce view-only mode, detach windows and transfer files over RDP."
outline: [2, 3]
---

# Remote desktops

AnyTerm runs native Rust RDP (IronRDP) and VNC clients directly inside the desktop app. You can manage Windows servers over RDP or shared macOS/Linux screens over VNC in the same tab strip and split panes as your SSH shells, with no external gateway and no GEEKFUN account required.

## Supported protocols and security

| Protocol | Default port | Supported authentication & transport | Security guidance |
| --- | --- | --- | --- |
| **RDP** | `3389` | TLS + Network Level Authentication (CredSSP) with username or `DOMAIN\user` and password. | Legacy RDP security, TLS-only login and automatic broker redirection are disabled. |
| **VNC** | `5900` | RFB 3.3 / 3.7 / 3.8, VeNCrypt 0.2 (`X509None`, `X509Vnc`), RSA-AES (`RA2`, `RA2r`, 256-bit) and `RSA-AES · Sign-in only` over SSH. | Classic VNC has no encryption or verifiable certificate; use it only through an SSH route or on an isolated network. |

## Start a desktop session

<DocsSteps>

### Add to a host or open a quick connection

Add **RDP · Remote desktop** or **VNC · Screen sharing** directly to a machine in **Hosts** to save its route and credential link, or choose **New session → Remote desktop** for a one-time session.

### Pick a direct route or tunnel through SSH

Use direct access when the desktop port is reachable on your network. To reach a loopback desktop (`127.0.0.1`) on a remote machine without exposing port `3389` or `5900`, bind **Route** to a saved SSH connection. AnyTerm opens a channel on that SSH connection without opening a local listening port, and never silently falls back to a direct connection if the SSH route is unavailable.

<DocsFigure src="/anyterm/desktop-en.webp" :crop="[550, 96, 896, 1037]" alt="Quick connection settings for RDP" caption="Configure direct or SSH-tunneled routes, credentials, starting resolution and View only before connecting." :width="1984" :height="1200" eager />

### Verify the certificate or public key pin

Before sending credentials over TLS or VNC RSA-AES, AnyTerm checks the exact leaf certificate or RFB public key SHA-256 fingerprint locally. Compare the full fingerprint with your administrator through a trusted channel, then click **Trust and connect**. Pins are scoped to protocol, route, endpoint and port; during planned certificate rotation, remove the old pin under **Certificates** and verify the new one on reconnect.

</DocsSteps>

## Workspace, windowing and view-only controls

Once connected, use the toolbar and **Desktop controls** (`⋯`) to work comfortably across monitors and split panes:

- **Keyboard capture**: Click the display to capture keys, press <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>G</kbd> to release focus, or use **Desktop controls** to send <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Delete</kbd>.
- **Scaling and displays**: Switch between **Fit** and **1:1**, pan with the hand tool, pick a single monitor under **All displays** (or drag **Select area…** when a server does not publish monitor geometry), and toggle full screen with <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Enter</kbd>.
- **Strict View only mode**: Enable **View only** before connecting or switch to it live when observing a colleague's session. View only releases held keys and blocks pointer input, clipboard sharing, microphone capture and file transfers across every window attached to that session.
- **Detached and Mini windows**: Open **Desktop controls → Move to window** to pop out an independent window, a separate window per remote display or an always-on-top **Mini window**. Use **Recover off-screen windows** if you unplug an external display, or press <kbd>⌘</kbd>+<kbd>⇧</kbd>+<kbd>W</kbd> on macOS to close a focused detached window without disconnecting.
- **Live diagnostics and host shortcuts**: Click the latency readout in the 24 px status bar to inspect incoming transfer rate, frame rate and direct TCP round-trip time. From **Desktop controls**, open SSH, Files or Monitoring on the same saved host without interrupting the live desktop.

::: warning Shared SSH routes and local console takeovers
If another person signs in physically at the remote workstation, AnyTerm pauses and leaves control with the local user until you explicitly reconnect. Likewise, before you close a shared SSH tab, AnyTerm lists every tunneled desktop, port forward, Files pane and MCP share that depends on it.
:::

## RDP audio, displays, folders and clipboard files

Before launching an RDP session, open **Displays, audio and folders** to enable device redirection selectively:

| Setting | Behavior | Saved in profile |
| --- | --- | --- |
| **Play remote audio here** | Streams remote system audio to your local output device. | Yes |
| **Use all local monitors in full screen** | Requests an extended multi-monitor layout when you enter full screen with **All displays** selected. | Yes |
| **Share microphone** | Lets remote apps use your default microphone with quick mute/resume; automatically suspends when the tab or window loses focus. | No |
| **Choose folder** | Mounts one local directory at `\\tsclient\Shared` with read, write and delete access until disconnect. Pick a dedicated folder on trusted servers only. | No |

You can also exchange text and files over the RDP clipboard (subject to server clipboard policy):

- **Text clipboard**: Click **Share text** for two-way sync up to `1 MiB` (Unicode on RDP, Latin-1 on classic VNC). Sharing pauses automatically when the tab is inactive and resets on disconnect.
- **Send files or images**: Copy local files, folders or an image (up to 512 entries, `8 GiB` total, or 16,777,216 pixels for images) and click **Transfer → Send clipboard** (or **Choose files…**), then paste in the remote app. Click **Stop sharing** when done; offers also expire after five minutes of inactivity or disconnect.
- **Receive files**: Copy files on the remote machine and click **Files available → Receive files**. AnyTerm downloads them into a separate `AnyTerm-` folder inside Downloads and treats remote files as untrusted until you inspect them.

## Next steps

<DocsCardGrid :cols="2">
  <DocsCard
    title="Hosts and jump routes"
    description="Attach SSH, RDP and VNC connections to the same host and manage shared SSH tunnels."
    href="/docs/anyterm/hosts-and-routes"
    icon="server"
  />
  <DocsCard
    title="Troubleshooting"
    description="Fix certificate pin changes, NLA authentication failures and SSH tunnel drops."
    href="/docs/anyterm/troubleshooting"
    icon="wrench"
  />
</DocsCardGrid>
