---
title: "Install AnyTerm on macOS, Windows or Linux"
description: "Download and install AnyTerm on macOS, Windows x64 or Linux x86-64, complete initial vault setup and learn how opt-in signed desktop updates work."
outline: [2, 3]
---

# Installation

AnyTerm ships as a compact native desktop application built with Rust and Tauri, with no bundled Chromium runtime. Every feature works after installation without creating a GEEKFUN account or entering a license key.

## Platform packages

Download verified desktop packages from the [GEEKFUN Downloads page](/download#anyterm) or [GitHub Releases](https://github.com/geek-fun/AnyTerm/releases).

| Operating system | Architecture | Package format | Signing & notes |
| --- | --- | --- | --- |
| <DocsPlatform name="macos" /> | Universal (`arm64` + `x86_64`) | `.dmg` | Developer ID signed and notarized; works on Apple silicon and Intel Macs |
| <DocsPlatform name="windows" /> | `x86_64` (64-bit) | `.exe` (NSIS) / `.msi` | Pick one installer format for a given version; Windows 10/11 with WebView2 |
| <DocsPlatform name="linux" /> | `x86_64` (64-bit) | `.deb`, `.rpm`, `.AppImage` | Debian/Ubuntu, Fedora/RHEL, or portable AppImage with system WebKitGTK |

## Install by platform

### macOS

<DocsSteps>

### Open the universal disk image

Double-click `AnyTerm_*_universal.dmg` in Finder.

### Drag AnyTerm to Applications

Move **AnyTerm** into the **Applications** folder so Spotlight indexing, Local Network permissions and opt-in updates resolve a stable application path.

### Launch and verify local network access

Open **AnyTerm** from **Applications**. The release bundle is signed with Developer ID and notarized by Apple. On macOS 15+, if you connect to servers on a private LAN or home lab, allow local network access when macOS prompts (or enable it later in **System Settings → Privacy & Security → Local Network**).

</DocsSteps>

### Windows

1. Download either the `.exe` setup package (recommended for single-user desktop installs) or the `.msi` package (for managed Windows deployments).
2. Run the installer and follow the setup prompts. Stick to one installer type when upgrading to avoid duplicate entries.
3. Launch **AnyTerm** from the Start menu. If Windows WSL distributions are installed on your machine, AnyTerm automatically discovers them for local terminal tabs.

### Linux

Choose the package format for your distribution and replace the wildcard with the file you downloaded:

::: code-group

```bash [Debian / Ubuntu (.deb)]
sudo apt install ./AnyTerm_*_amd64.deb
```

```bash [Fedora / RHEL (.rpm)]
sudo dnf install ./AnyTerm-*.x86_64.rpm
```

```bash [AppImage (Portable)]
chmod +x ./AnyTerm_*_amd64.AppImage
./AnyTerm_*_amd64.AppImage
```

:::

The `.deb` and `.rpm` packages register a desktop entry in your application launcher.

## First launch

On your first launch, AnyTerm guides you through creating the local encrypted credential vault before you save any server secrets.

<DocsFigure src="/anyterm/vault-en.webp" :crop="[568, 173, 848, 854]" alt="Standard and Hardened unlock options" caption="Choose Standard mode for system keychain unlock or Hardened mode to require your master password on every startup." :width="1984" :height="1200" eager />

<DocsSteps>

### Choose a vault unlock mode

Select **Standard** to unlock automatically through your OS keychain at startup, or **Hardened** to require your master password on every launch and after idle lock. Both modes ask you to set or generate a master password and download a separate Recovery Key.

### Import existing hosts or add one manually

Open **Hosts**. If you already keep SSH aliases in `~/.ssh/config`, PuTTY sessions or an AnyTerm export, click **+ → Import hosts** to preview them without modifying `~/.ssh/config`. Otherwise, click **+** to add your first host manually.

### Pick your theme and language

Open **Settings** to switch between Light, Dark or System theme, and between English and Simplified Chinese.

</DocsSteps>

## Opt-in signed updates

AnyTerm does not run silent background update checks by default. When you want to check for a new desktop version, open **Settings → About** and opt in to update checks. The updater verifies signed release metadata (`latest.json` and `.sig` signatures from GitHub Releases) before installing.

::: tip Data directory locations
AnyTerm stores its local database (`anyterm.db`), encrypted vault (`vault.snap`, `vault.meta.json`) and `known_hosts` file inside your OS application data directory:
- **macOS**: `~/Library/Application Support/club.geekfun.anyterm/`
- **Windows**: `%APPDATA%\club.geekfun.anyterm\`
- **Linux**: `~/.local/share/club.geekfun.anyterm/`
:::

## Next steps

<DocsCardGrid :cols="2">
  <DocsCard
    title="Set up the credential vault"
    description="Understand Standard vs Hardened security guarantees, master passwords and Recovery Key verification."
    href="/docs/anyterm/credential-vault"
    icon="shield"
  />
  <DocsCard
    title="Open your first SSH connection"
    description="Configure SSH authentication, verify the host fingerprint and confirm your remote login."
    href="/docs/anyterm/first-ssh-connection"
    icon="terminal"
  />
</DocsCardGrid>
