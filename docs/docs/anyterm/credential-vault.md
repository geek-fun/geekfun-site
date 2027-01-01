---
title: "Local Credential Vault & Recovery in AnyTerm"
description: "Configure Standard or Hardened unlock modes, manage master passwords and Recovery Keys, and understand how AnyTerm stores secrets locally in Stronghold."
outline: [2, 3]
---

# Credential vault

AnyTerm stores saved passwords, SSH private keys, key passphrases, one-time code seeds and AI provider API keys inside a local encrypted Stronghold vault. Connection metadata lives separately in SQLite and holds references rather than copies of secrets, so updating a Keychain updates every connection that points to it.

Setting up the vault, choosing a master password and creating a Recovery Key require no GEEKFUN account and no subscription.

## Standard vs Hardened unlock modes

Choose the mode that matches how you balance convenience and workstation lock policy:

| Mode | On app startup | On screen lock or 5 minutes without credential use |
| --- | --- | --- |
| **Standard** | Tries the OS keychain once to unlock automatically. Your operating system may ask to authorize access. | Stays unlocked by default; you can still turn on auto-lock in Settings. |
| **Hardened** | Prompts for your master password every time AnyTerm launches. | Locks automatically; you must re-enter your master password to unlock. |

<DocsFigure src="/anyterm/vault-en.webp" :crop="[568, 173, 848, 854]" alt="Standard and Hardened unlock options" caption="Both modes require a master password when creating a new vault. You can review or switch modes later in Settings." :width="1984" :height="1200" eager />

Once a vault locks during use, automatic keychain unlock does not re-trigger on its own. Connections, the AI Assistant and local MCP clients can never unlock a locked vault behind your back.

## Set up a new vault

<DocsSteps>

### Create or generate a master password

Every new vault requires a master password between 12 characters and 1,024 UTF-8 bytes. You can type your own or leave the field blank and click **Generate master password**. Save the generated password (including hyphens) in a password manager before confirming, because AnyTerm displays it only during setup.

### Download the Recovery Key

After creating the vault, click **Download Recovery Key** and store the `.txt` file in a private location separate from the vault data directory. You can also generate one later while the vault is unlocked.

### Review or change mode anytime

Open **Settings → Credential vault** to see the active mode, lock state, auto-lock setting and master password status. Click **Change mode** to switch between Standard and Hardened. Moving to Standard keeps your master password as a fallback and turns off auto-lock unless you re-enable it.

</DocsSteps>

## Recovery Key status and on-device recovery

A Recovery Key unlocks an **existing** encrypted vault on the same device if you forget your master password. It does not contain your saved secrets and cannot restore deleted files.

| Status in Settings | Meaning and recommended action |
| --- | --- |
| **Not downloaded** | No Recovery Key exists for this vault yet. Download one while the vault is unlocked. |
| **Downloaded** | AnyTerm saved a key file on this device at the shown timestamp. It does not track whether you later moved or deleted that file. |
| **Configured** | A Recovery Key is registered, but this device has no download timestamp. Use **Verify file** to confirm your backup matches. |

- **Verify file** checks your `.txt` file against the active vault without changing your password, mode or key.
- **Replace key** issues a brand-new key if you lose the old file while still unlocked. The new file must save cleanly before the old key is invalidated.
- **Use Recovery Key** (when locked) lets you set a new master password using the matching `.txt` file and puts the device into Hardened mode.

::: warning Treat the Recovery Key like a master secret
Anyone who holds both the Recovery Key `.txt` file and the matching local vault files (`vault.snap` and `vault.meta.json`) can decrypt the saved credentials. Keep the Recovery Key stored separately from your machine backup or vault directory.
:::

## Local storage files and moving devices

AnyTerm manages four files together in its application data directory (`~/Library/Application Support/club.geekfun.anyterm/` on macOS, `%APPDATA%\club.geekfun.anyterm\` on Windows, `~/.local/share/club.geekfun.anyterm/` on Linux):

| File | Purpose |
| --- | --- |
| `anyterm.db` | SQLite database holding hosts, connections, routes, labels and credential references |
| `vault.snap` | Encrypted Stronghold snapshot containing saved secrets |
| `vault.meta.json` | Vault identity, wrapped key slots for unlock methods and atomic recovery state |
| `vault.lock` | Lock guard preventing concurrent writes |

Never edit these files manually, and keep `vault.snap` and `vault.meta.json` together.

When moving to another machine, **Export hosts** writes a unified JSON file with your host settings, tags, groups, OS labels and jump routes, while intentionally excluding passwords, private keys and OTP seeds. Make sure you still have access to your original credentials before wiping an old workstation; signing in to an account cannot recover lost local vault data.

## Next steps

<DocsCardGrid :cols="2">
  <DocsCard
    title="Hosts and jump routes"
    description="Import existing OpenSSH or PuTTY configs and link saved Keychains per protocol."
    href="/docs/anyterm/hosts-and-routes"
    icon="server"
  />
  <DocsCard
    title="Troubleshooting"
    description="Resolve failed keychain unlocks, locked vault prompts and authentication errors."
    href="/docs/anyterm/troubleshooting"
    icon="wrench"
  />
</DocsCardGrid>
