---
title: "First SSH Connection in AnyTerm"
description: "Create a host, choose password, SSH key, ssh-agent or OTP authentication, verify the server's host key fingerprint and confirm the remote login."
outline: [2, 3]
---

# First SSH connection

Once AnyTerm is installed and your local vault is unlocked, you can open a real interactive PTY shell to any server you have permission to access. Have the host address, SSH port, username, credentials and expected host key fingerprint ready from your server administrator or cloud console.

## Add a host and open a shell

<DocsSteps>

### Create the host record

In **Hosts**, click **`+`** to add a machine. Give it a recognizable name (for example `Edge API`), optionally assign an environment label or tags, and enter the actual hostname or IP address. Any addresses shown in these screenshots are reserved demonstration values.

### Add an SSH connection and authentication method

Attach an **SSH** connection, set the port (default `22`) and enter the username. Choose the authentication method the server expects, test or save the host, then return to **Hosts**.

<DocsFigure src="/anyterm/setup-en.webp" :crop="[606, 140, 1268, 1220]" alt="SSH settings for Edge API" caption="Enter your host address, port, username and authentication method. Port 22 is the default for SSH." :width="2480" :height="1500" eager />

### Verify the host key fingerprint

Click **SSH** on the host card. On the first connection to a server, AnyTerm pauses before sending credentials and displays the server's host key fingerprint (Trust on First Use). Compare the complete fingerprint against your trusted record and accept only if they match. Cancel immediately if they differ.

</DocsSteps>

After you accept a host key, AnyTerm records it in `known_hosts` inside its local data directory. On later connections, AnyTerm refuses to connect with `HOST_KEY_CHANGED` if the server presents a different key, protecting you from silent interception or misdirected traffic.

## Supported SSH authentication methods

You can switch or combine authentication methods per SSH connection without duplicating the host record:

| Method | How it works | When to use it |
| --- | --- | --- |
| **Password** | Uses a password stored in a named Keychain or entered when connecting. | Quick setup or hosts where password login is mandated |
| **Saved SSH key** | Stores an imported private key inside AnyTerm's encrypted local vault. | Keeping keys portable inside the vault with one-place updates |
| **Private key file** | Reads an existing OpenSSH or PEM file directly from disk. Prompts for a passphrase unless a saved passphrase unlocks it. | Keeping existing `~/.ssh/id_*` files in place |
| **SSH agent** | Connects to the system agent or a custom socket/named pipe. List public identities to pick a specific key, or let AnyTerm try available keys without exporting the private key. | Hardware keys, YubiKeys, 1Password SSH agent or enterprise `ssh-agent` |
| **Keyboard-interactive & OTP** | Displays all server challenge rounds together. Pair with a saved Base32 secret (6-digit SHA-1 TOTP with 30-second period or HOTP with configurable counter) and click **Use saved code**. | Bastions and production servers requiring 2FA/MFA codes |

## Verify the remote target

Right after connecting, run three read-only commands on Unix-like servers to confirm the exact user, machine and working directory before making changes:

```sh
whoami
hostname
pwd
```

<DocsFigure src="/anyterm/identity-en.webp" :crop="[360, 0, 1070, 630]" alt="Checking the remote login and directory" caption="Confirm that the remote user, hostname and working directory match the machine you intended to open." :width="2480" :height="1500" />

On a successful SSH connection or connection test, AnyTerm also runs a separate read-only channel query to detect the operating system and version, updating the host card icon so you can recognize Linux distributions, macOS and Windows servers at a glance.

::: warning Verify the active account before sensitive edits
A successful login only proves the credentials you used are valid on that endpoint. If `whoami` or the pane header shows a different account or environment than expected, close the tab and select the right connection from the host card before running commands.
:::

## Next steps

With your first shell verified, organize multi-account routes or open an SFTP pane beside your terminal.

<DocsCardGrid :cols="2">
  <DocsCard
    title="Hosts, jump routes and port forwarding"
    description="Attach multiple accounts to one machine, import OpenSSH or PuTTY configs and chain jump hosts."
    href="/docs/anyterm/hosts-and-routes"
    icon="server"
  />
  <DocsCard
    title="SFTP and file editing"
    description="Open remote files beside your active SSH shell and edit configuration files directly."
    href="/docs/anyterm/sftp"
    icon="folder"
  />
</DocsCardGrid>
