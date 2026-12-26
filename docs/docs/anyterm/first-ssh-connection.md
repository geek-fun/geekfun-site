---
title: "AnyTerm | First SSH connection"
description: "Connect to a machine you control. Ask its administrator for the host address, SSH port, username and expected host key fingerprint."
outline: [2, 3]
---

# First SSH connection

Connect to a machine you control. Ask its administrator for the host address, SSH port, username and expected host key fingerprint.

## Open a shell

1. In **Hosts**, use **+** to add a host. Give it a recognizable name such as Edge API and enter the actual address. The example addresses in this guide are reserved for demonstrations.
2. Add **SSH**. Enter the assigned port (usually 22) and user. Choose a password, saved key, local private key file or SSH agent that the server accepts. Save the host.
3. Select **SSH** on the host card. Compare the complete host key fingerprint with the trusted value before accepting. Cancel if the two differ.

<DocsFigure src="/anyterm/setup-en.webp" :crop="[606, 140, 1268, 1220]" alt="SSH settings for Edge API" caption="Use your own address and username. Port 22 is the default for SSH." :width="2480" :height="1500" eager />

## Verify the remote target

On a Unix-like server, run the following read-only commands. Compare the username, hostname and working directory with the server you intended to open.

```sh
whoami
hostname
pwd
```

<DocsFigure src="/anyterm/identity-en.webp" :crop="[360, 0, 1070, 630]" alt="Checking the remote login and directory" caption="Here, demo is signed in on edge and the working directory is /srv/edge." :width="2480" :height="1500" />

If you see a different user, disconnect and choose the correct account on the host card. A successful connection only confirms the credentials you actually used.

## Related guides

<div class="docs-section-links">

- [Hosts and jump routes](/docs/anyterm/hosts-and-routes)
- [SFTP and file editing](/docs/anyterm/sftp)

</div>
