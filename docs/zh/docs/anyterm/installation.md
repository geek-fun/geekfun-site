---
title: "在 macOS、Windows 或 Linux 上安装 AnyTerm"
description: "下载并安装 macOS 通用版、Windows x64 或 Linux x86-64 原生安装包，完成首次启动的本地凭据保险库向导，并了解按需开启的签名更新。"
outline: [2, 3]
---

# 安装与启动

AnyTerm 基于 Rust 与 Tauri 构建，不内置 Chromium 体积包，安装后即可使用全部桌面功能，无需注册 GEEKFUN 账号或输入激活码。

## 各平台安装包

从 [GEEKFUN 下载页](/zh/download#anyterm) 或 [GitHub Releases](https://github.com/geek-fun/AnyTerm/releases) 获取当前版本的官方安装包：

| 操作系统 | 架构 | 安装包格式 | 签名与说明 |
| --- | --- | --- | --- |
| <DocsPlatform name="macos" /> | 通用包（`arm64` + `x86_64`） | `.dmg` | 已通过 Apple Developer ID 签名与公证，原生支持 Apple 芯片与 Intel Mac |
| <DocsPlatform name="windows" /> | `x86_64`（64 位） | `.exe`（NSIS）/ `.msi` | 同一版本任选其一安装即可，需 Windows 10/11（WebView2） |
| <DocsPlatform name="linux" /> | `x86_64`（64 位） | `.deb`、`.rpm`、`.AppImage` | 覆盖 Debian/Ubuntu、Fedora/RHEL 与便携 AppImage，复用系统 WebKitGTK |

## 按平台安装

### macOS

<DocsSteps>

### 打开通用磁盘映像

在访达中双击下载好的 `AnyTerm_*_universal.dmg`。

### 拖入「应用程序」文件夹

将 **AnyTerm** 拖入 **Applications（应用程序）**，确保聚焦搜索、本地网络授权与应用内签名更新都指向固定路径。

### 首次启动并确认本地网络权限

从「应用程序」打开 **AnyTerm**。正式发行包已通过 Developer ID 签名和 Apple 公证。在 macOS 15 及以上系统连接局域网或内网主机时，若弹出本地网络访问提示请选择允许；如不慎拒绝，可在 **系统设置 → 隐私与安全性 → 本地网络** 中重新开启。

</DocsSteps>

### Windows

1. 下载 `.exe` 安装程序（适合个人日常安装）或 `.msi` 安装包（适合企业/受控环境分发）。
2. 双击运行并按引导完成安装；后续升级保持使用同一种格式，避免出现重复安装项。
3. 从开始菜单启动 **AnyTerm**。若本机已安装 Windows WSL 发行版，AnyTerm 会自动识别并允许在标签页中直接打开 WSL 本地终端。

### Linux

按你的发行版选择对应命令，并将通配符替换为实际下载的文件名：

::: code-group

```bash [Debian / Ubuntu (.deb)]
sudo apt install ./AnyTerm_*_amd64.deb
```

```bash [Fedora / RHEL (.rpm)]
sudo dnf install ./AnyTerm-*.x86_64.rpm
```

```bash [AppImage（便携运行）]
chmod +x ./AnyTerm_*_amd64.AppImage
./AnyTerm_*_amd64.AppImage
```

:::

`.deb` 和 `.rpm` 包会自动注册桌面快捷方式，方便从系统应用启动器打开。

## 首次启动配置

首次打开 AnyTerm 时，应用会先引导你初始化本地加密凭据保险库，确保之后保存的服务器凭据都有明确保护策略。

<DocsFigure src="/anyterm/vault-zh.webp" :crop="[568, 173, 848, 854]" alt="凭据保险库的两种解锁方式" caption="按使用环境在「标准模式」（系统钥匙串自动解锁）与「强化模式」（每次启动输入主密码）之间选择。" :width="1984" :height="1200" eager />

<DocsSteps>

### 选择凭据保险库解锁模式

日常个人电脑可选 **标准模式**（启动时通过系统钥匙串解锁），高安全环境可选 **强化模式**（每次启动以及锁屏/空闲后均需主密码）。无论哪种模式，创建新保险库时都需要设置或生成主密码，并建议立即下载恢复密钥。

### 导入已有主机或手动新建

进入 **主机** 页面。如果你已经维护了 `~/.ssh/config`、PuTTY 会话或 AnyTerm JSON 导出文件，可点击 **+ → 导入主机** 先预览再勾选导入，且不会改动原有的 `~/.ssh/config`。也可以直接点击 **+** 手动添加第一台服务器。

### 调整外观与语言

在 **设置** 中可切换浅色、深色或跟随系统主题，并在简体中文与英文界面间自由切换。

</DocsSteps>

## 按需开启的签名更新

为了保持零静默外连，AnyTerm 默认不会在后台自动检查更新。如需获取桌面新版本，可前往 **设置 → 关于** 手动开启更新检查。更新器在安装前会校验来自 GitHub Releases 的签名清单（`latest.json` 与 `.sig`）。

::: tip 本地数据目录位置
AnyTerm 将本地数据库（`anyterm.db`）、加密保险库（`vault.snap`、`vault.meta.json`）以及 `known_hosts` 保存在系统的应用数据目录中：
- **macOS**：`~/Library/Application Support/club.geekfun.anyterm/`
- **Windows**：`%APPDATA%\club.geekfun.anyterm\`
- **Linux**：`~/.local/share/club.geekfun.anyterm/`
:::

## 下一步

<DocsCardGrid :cols="2">
  <DocsCard
    title="配置凭据保险库"
    description="深入了解标准与强化模式的锁定策略、主密码规则以及恢复密钥校验。"
    href="/zh/docs/anyterm/credential-vault"
    icon="shield"
  />
  <DocsCard
    title="建立首次 SSH 连接"
    description="添加服务器、选择认证方式、核对主机指纹并确认登录目标。"
    href="/zh/docs/anyterm/first-ssh-connection"
    icon="terminal"
  />
</DocsCardGrid>
