---
title: "AnyTerm ドキュメント | SSH、SFTP、リモートデスクトップ、MCP ガイド"
description: "macOS、Windows、Linux 版 AnyTerm v0.1.0 の完全ドキュメント。ネイティブアプリのインストール、ローカル保管庫での認証情報保護、SSH・SFTP・RDP・VNC 接続、AI エージェントのアクセス制御まで解説します。"
outline: [2, 3]
---

# AnyTerm ドキュメント

AnyTerm は、macOS、Windows、Linux 向けに Rust と Tauri で構築されたオープンソースのネイティブリモートワークスペースです。SSH ターミナル、ローカルシェル（Windows WSL を含む）、SFTP ファイル編集、RDP・VNC リモートデスクトップ、ホスト監視、ローカル暗号化認証情報保管庫、そして権限範囲を制限できる AI エージェント制御を 1 つのウィンドウに統合しています。

AnyTerm に含まれるすべての機能は Apache 2.0 ライセンスのもとローカルで動作し、GEEKFUN アカウント、サブスクリプション、テレメトリは一切不要です。

## AnyTerm のリモート作業モデル

最初のサーバーを登録する前に、ワークスペースを構成する 4 つの基本概念の関係を押さえておくと整理しやすくなります。

| 概念 | 保持する情報 | 保存場所 |
| --- | --- | --- |
| **Host（ホスト）** | 論理的な 1 台のマシン。表示名、アドレス、自動検出された OS、環境ラベル、タグを管理します。 | ローカル SQLite（`anyterm.db`）に保存 |
| **Connection（接続）** | ホスト上のプロトコルとアカウント。SSH アカウント、踏み台経路、ポートフォワーディング、RDP・VNC プロファイルを含みます。 | ホストに紐付け（1 台のホストに複数登録可能） |
| **Keychain（キーチェーン）** | 再利用できる名前付きの機密情報。パスワード、SSH 秘密鍵、鍵パスフレーズ、TOTP/HOTP シードを管理します。 | ローカルの Stronghold 保管庫（`vault.snap`）内に暗号化保存 |
| **Session（セッション）** | 実行中のタブや分割ペイン（SSH ターミナル、ローカルシェル、SFTP の Files、RDP・VNC デスクトップ）。 | メモリ上で動作。コマンドを再実行せずにレイアウトを復元可能 |

<DocsFigure src="/anyterm/files-en.webp" alt="Edge API の SSH と SFTP の分割画面" caption="1 台のホストから SSH ターミナル、SFTP ファイル一覧、リモートデスクトップをサイズ変更可能な分割ペインに並べて開けます。" :width="2480" :height="1500" eager />

これらのガイドに掲載しているスクリーンショットは、説明用の仮想ホストとサンプルディレクトリを使用しています。ファイルの変更やコマンドの実行前には、ご自身のウィンドウヘッダーに表示される実際のアカウント、環境バッジ、アドレスを必ず確認してください。

## はじめに

まずはネイティブパッケージをインストールし、ローカル保管庫をセットアップして、最初の SSH ログインを確認します。

<DocsCardGrid :cols="2">
  <DocsCard
    title="インストール"
    description="署名済みの macOS ユニバーサル DMG、Windows x64 インストーラー、または Linux パッケージを導入し、オプトイン更新を設定します。"
    href="/ja/docs/anyterm/installation"
    icon="download"
  />
  <DocsCard
    title="初めての SSH 接続"
    description="ホストを追加し、パスワード・SSH 鍵・エージェント・OTP 認証を選択して、ホスト鍵フィンガープリントとログイン先を検証します。"
    href="/ja/docs/anyterm/first-ssh-connection"
    icon="terminal"
  />
  <DocsCard
    title="認証情報の保管庫"
    description="Standard と Hardened のロック解除モードを比較し、マスターパスワードの生成と復旧キーの安全な保管方法を確認します。"
    href="/ja/docs/anyterm/credential-vault"
    icon="shield"
  />
  <DocsCard
    title="ホストと踏み台"
    description="OpenSSH や PuTTY から設定を取り込み、1 台のホストに複数アカウントやプロトコルを紐付け、踏み台連鎖とポートフォワーディングを構成します。"
    href="/ja/docs/anyterm/hosts-and-routes"
    icon="server"
  />
</DocsCardGrid>

## リモート操作

ホストと接続経路を登録したら、ターミナル、ファイル編集、リモートデスクトップ、リアルタイム監視を 1 つのワークスペースで組み合わせて使います。

<DocsCardGrid :cols="2">
  <DocsCard
    title="ターミナルと tmux"
    description="コマンドの終了ブロックを確認し、ローカルシェルや WSL を開き、フォントを調整して検証済みのリモート tmux セッションに再接続します。"
    href="/ja/docs/anyterm/terminal-and-tmux"
    icon="code"
  />
  <DocsCard
    title="SFTP とファイル編集"
    description="SSH の横でディレクトリを参照し、ターミナル内のパスをクリックしてリモートファイルを直接編集しながら、接続先の取り違えを防ぎます。"
    href="/ja/docs/anyterm/sftp"
    icon="folder"
  />
  <DocsCard
    title="リモートデスクトップ"
    description="RDP または VNC へ直接または SSH 経由で接続します。TLS 証明書のピン留め、閲覧専用モード、クリップボード経由のファイル転送に対応しています。"
    href="/ja/docs/anyterm/remote-desktop"
    icon="monitor"
  />
  <DocsCard
    title="モニタリング"
    description="すべてのマシンでシェルを開かずに、監視対象リストに登録した SSH ホストの CPU、メモリ、ディスク、ネットワークの推移をまとめて追跡します。"
    href="/ja/docs/anyterm/monitoring"
    icon="zap"
  />
</DocsCardGrid>

## AI とアクセス管理

AI 機能は完全に任意です。有効にした場合でも、認証情報はローカル保管庫にとどまり、コマンド実行やファイル変更はすべてご自身の管理下に置かれます。

<DocsCardGrid :cols="2">
  <DocsCard
    title="AI アシスタント"
    description="任意のモデルプロバイダーを設定し、マスク処理された端末抜粋をプレビューして、コンテキスト圧縮や危険パターンのブロックを管理します。"
    href="/ja/docs/anyterm/assistant"
    icon="sparkles"
  />
  <DocsCard
    title="MCP の権限"
    description="ローカル stdio 経由で Claude Code、Codex、Cursor を接続し、ホストごとの権限付与、コマンド承認、稼働中ターミナルの操作引き継ぎを行います。"
    href="/ja/docs/anyterm/mcp"
    icon="lock"
  />
  <DocsCard
    title="トラブルシューティング"
    description="タイムアウト、macOS のローカルネットワーク制限、ホスト鍵の変更、保管庫のロック、SFTP の接続先不一致、MCP エラーを切り分けます。"
    href="/ja/docs/anyterm/troubleshooting"
    icon="wrench"
  />
</DocsCardGrid>

[AnyTerm をダウンロード](/ja/download#anyterm) · [GitHub](https://github.com/geek-fun/AnyTerm)
