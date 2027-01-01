---
title: "macOS、Windows、Linux への AnyTerm インストール"
description: "macOS、Windows x64、Linux x86-64 に AnyTerm をダウンロードしてインストールし、保管庫の初期設定と署名済みオプトイン更新の仕組みを確認します。"
outline: [2, 3]
---

# インストール

AnyTerm は、Rust と Tauri で構築された軽量なネイティブデスクトップアプリケーションです。Chromium ランタイムを同梱しないためフットプリントが小さく、インストール後は GEEKFUN アカウントの作成やライセンスキーの入力なしですべての機能を利用できます。

## プラットフォーム別パッケージ

検証済みのデスクトップパッケージは、[GEEKFUN ダウンロードページ](/ja/download#anyterm) または [GitHub Releases](https://github.com/geek-fun/AnyTerm/releases) から入手できます。

| OS | アーキテクチャ | パッケージ形式 | 署名と補足 |
| --- | --- | --- | --- |
| <DocsPlatform name="macos" /> | Universal (`arm64` + `x86_64`) | `.dmg` | Developer ID 署名・Apple 公証済み。Apple シリコンと Intel Mac の両方で動作 |
| <DocsPlatform name="windows" /> | `x86_64`（64 ビット） | `.exe` (NSIS) / `.msi` | 同一バージョンではどちらか一方を選択。WebView2 搭載の Windows 10/11 に対応 |
| <DocsPlatform name="linux" /> | `x86_64`（64 ビット） | `.deb`, `.rpm`, `.AppImage` | Debian/Ubuntu、Fedora/RHEL、またはシステム WebKitGTK を用いるポータブル AppImage |

## OS ごとのインストール手順

### macOS

<DocsSteps>

### ユニバーサルディスクイメージを開く

Finder で `AnyTerm_*_universal.dmg` をダブルクリックします。

### AnyTerm をアプリケーションフォルダへ移動する

**AnyTerm** を **アプリケーション（Applications）** フォルダにドラッグします。アプリケーションパスを固定することで、Spotlight の検索インデックス、ローカルネットワーク権限、オプトイン更新が安定して動作します。

### 起動してローカルネットワークアクセスを許可する

**アプリケーション** から **AnyTerm** を起動します。リリースバンドルは Developer ID で署名され、Apple の公証を通過しています。macOS 15 以降でプライベート LAN や自宅ラボのサーバーへ接続する場合は、システムからの許可ダイアログでローカルネットワークアクセスを許可してください（あとから **システム設定 → プライバシーとセキュリティ → ローカルネットワーク** でも有効にできます）。

</DocsSteps>

### Windows

1. 個人向けデスクトップ環境には `.exe` セットアップパッケージ、管理下での配布には `.msi` パッケージのいずれかをダウンロードします。
2. インストーラーを実行し、画面の案内に従って導入します。アップグレード時の重複登録を防ぐため、同じ形式のインストーラーを継続して使用してください。
3. スタートメニューから **AnyTerm** を起動します。Windows WSL のディストリビューションが導入されていれば、ローカルターミナルのタブ候補として自動検出されます。

### Linux

お使いのディストリビューションに合う形式を選び、ワイルドカードを実際にダウンロードしたファイル名に置き換えて実行します。

::: code-group

```bash [Debian / Ubuntu (.deb)]
sudo apt install ./AnyTerm_*_amd64.deb
```

```bash [Fedora / RHEL (.rpm)]
sudo dnf install ./AnyTerm-*.x86_64.rpm
```

```bash [AppImage（ポータブル）]
chmod +x ./AnyTerm_*_amd64.AppImage
./AnyTerm_*_amd64.AppImage
```

:::

`.deb` と `.rpm` パッケージは、アプリケーションランチャーにデスクトップエントリを自動登録します。

## 初回起動時のセットアップ

初回起動時、AnyTerm はサーバーの機密情報を保存する前にローカルの暗号化認証情報保管庫を作成する手順を案内します。

<DocsFigure src="/anyterm/vault-en.webp" :crop="[568, 173, 848, 854]" alt="Standard と Hardened のロック解除オプション" caption="システムキーチェーンで自動解除する Standard モードか、毎回マスターパスワードを求める Hardened モードを選びます。" :width="1984" :height="1200" eager />

<DocsSteps>

### 保管庫のロック解除モードを選ぶ

起動時に OS のキーチェーンで自動解除する **Standard**、または起動時と一定時間の無操作ロック後に毎回マスターパスワードを要求する **Hardened** のいずれかを選択します。どちらのモードでも、マスターパスワードの設定（または自動生成）と、別管理の **Recovery Key**（復旧キー）のダウンロードを行います。

### 既存ホストを取り込むか手動で追加する

**Hosts** を開きます。`~/.ssh/config` に定義済みの SSH エイリアスや、PuTTY のセッション、AnyTerm のエクスポートファイルがある場合は、**+ → Import hosts** をクリックすると `~/.ssh/config` を書き換えずに内容をプレビューして取り込めます。新規に登録する場合は **+** から手動で追加します。

### テーマと言語を選ぶ

**Settings** を開き、テーマ（Light / Dark / System）と表示言語（英語 / 簡体字中国語）を好みに合わせて切り替えます。

</DocsSteps>

## オプトインの署名済みアップデート

AnyTerm は既定ではバックグラウンドでの自動更新チェックを行いません。新しいバージョンを確認したいときに **Settings → About** を開き、更新チェックをオプトインで有効にします。アップデーターはインストール前に GitHub Releases 上の署名済みメタデータ（`latest.json` と `.sig` 署名）を検証します。

::: tip データディレクトリの保存場所
AnyTerm はローカルデータベース（`anyterm.db`）、暗号化保管庫（`vault.snap`、`vault.meta.json`）、`known_hosts` ファイルを OS のアプリケーションデータディレクトリに保存します。
- **macOS**: `~/Library/Application Support/club.geekfun.anyterm/`
- **Windows**: `%APPDATA%\club.geekfun.anyterm\`
- **Linux**: `~/.local/share/club.geekfun.anyterm/`
:::

## 次のステップ

<DocsCardGrid :cols="2">
  <DocsCard
    title="認証情報の保管庫を設定する"
    description="Standard と Hardened のセキュリティ特性、マスターパスワード、復旧キーの検証方法を確認します。"
    href="/ja/docs/anyterm/credential-vault"
    icon="shield"
  />
  <DocsCard
    title="最初の SSH 接続を開く"
    description="SSH の認証方式を設定し、ホスト鍵のフィンガープリントとリモートログイン先を確認します。"
    href="/ja/docs/anyterm/first-ssh-connection"
    icon="terminal"
  />
</DocsCardGrid>
