---
title: "AnyTerm | Credential vault"
description: "Choose an unlock policy for saved passwords, private keys and one-time code seeds. The encrypted vault stays on this device."
outline: [2, 3]
---

# Credential vault

Choose an unlock policy for saved passwords, private keys and one-time code seeds. The encrypted vault stays on this device.

## Set up local access

1. Choose **Standard** to try the system keychain at startup or **Hardened** to enter a master password at each launch. Hardened mode also locks on screen lock or after five minutes without credential use.
2. Enter a master password of at least 12 characters or generate one. Save it in a password manager before confirming. Both modes require a master password for new vaults.
3. Download the Recovery Key and keep it separately from the vault. Anyone with both the file and matching encrypted data can unlock the credentials.

<DocsFigure src="/anyterm/vault-en.webp" :crop="[568, 173, 848, 854]" alt="Standard and Hardened unlock options" caption="The startup mode controls when AnyTerm asks for your master password." :width="1984" :height="1200" eager />

## Recover or move

Open **Settings → Credential vault** to check the lock state or retry system unlock. Use your master password if automatic unlock fails. A Recovery Key requires the existing encrypted data and metadata.

A host export excludes passwords, private keys and OTP seeds. Before replacing a device, make sure you still have the original credentials. Signing in cannot recover lost vault data.

## Related guides

<div class="docs-section-links">

- [Installation](/docs/anyterm/installation)
- [Hosts and jump routes](/docs/anyterm/hosts-and-routes)

</div>
