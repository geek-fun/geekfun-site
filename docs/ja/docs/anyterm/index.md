---
title: "AnyTerm | ドキュメント"
description: "AnyTerm は macOS、Windows、Linux で SSH 端末、SFTP、リモートデスクトップをまとめて使えるアプリです。接続を許可されたサーバーとアカウントを用意してください。"
outline: [2, 3]
---

# AnyTerm ドキュメント

AnyTerm は macOS、Windows、Linux で SSH 端末、SFTP、リモートデスクトップをまとめて使えるアプリです。接続を許可されたサーバーとアカウントを用意してください。

1 台のマシンを 1 つのホストとして登録し、アカウントやプロトコルごとに接続を追加します。開いた端末やファイル、デスクトップは Sessions に並びます。

<div class="docs-section-links">

- [インストール](/ja/docs/anyterm/installation)
- [初めての SSH 接続](/ja/docs/anyterm/first-ssh-connection)
- [認証情報の保管庫](/ja/docs/anyterm/credential-vault)

</div>

<DocsFigure src="/anyterm/files-en.webp" alt="Edge API の SSH と SFTP の分割画面" caption="端末の横に SFTP の接続先と /srv/edge の内容が表示されています。" :width="2480" :height="1500" eager />

画面例では英語の UI とサンプルデータを使用しています。操作の前に実際のアカウント、環境、アドレスを確認してください。

## はじめに

- **[インストール](/ja/docs/anyterm/installation)** — ご利用の OS に合うパッケージを選び、初回起動時に保管庫を設定します。SSH 接続に GEEKFUN アカウントは不要です。
- **[初めての SSH 接続](/ja/docs/anyterm/first-ssh-connection)** — 接続先のアドレス、SSH ポート、ユーザー名、ホスト鍵のフィンガープリントを管理者に確認します。
- **[認証情報の保管庫](/ja/docs/anyterm/credential-vault)** — パスワード、秘密鍵、ワンタイムパスワードのシードを暗号化して端末内に保管します。
- **[ホストと踏み台](/ja/docs/anyterm/hosts-and-routes)** — 同じマシンに複数のアカウントを登録できます。プライベートネットワークには許可された経路や踏み台を用意します。

## リモート操作

- **[ターミナルと tmux](/ja/docs/anyterm/terminal-and-tmux)** — シェルのマーカーで失敗したコマンドを調べます。接続が途切れそうなときは、あらかじめリモートの tmux で作業を始めます。
- **[SFTP とファイル編集](/ja/docs/anyterm/sftp)** — SSH 接続を使って SFTP でファイルを開けます。アップロードや保存の前に実際のアカウントとパスを確認してください。
- **[リモートデスクトップ](/ja/docs/anyterm/remote-desktop)** — Windows セッションには RDP、対応ホストの画面共有には VNC を使えます。接続先でサービスが有効か確認します。
- **[モニタリング](/ja/docs/anyterm/monitoring)** — 個別の端末を開かずに複数の SSH ホストの負荷を比較し、1 台の履歴を詳しく確認します。

## AI とアクセス管理

- **[AI アシスタント](/ja/docs/anyterm/assistant)** — 端末の問題を AI に相談するとき、モデル提供元に渡す情報を自分で選べます。
- **[MCP の権限](/ja/docs/anyterm/mcp)** — ローカル MCP ブリッジを使って、テスト用ホストへのアクセスを外部エージェントに許可します。端末出力の共有は別に設定します。
- **[トラブルシューティング](/ja/docs/anyterm/troubleshooting)** — 最後に成功した段階を特定します。ネットワーク、認証、シェルの起動を順に確認してください。

[AnyTerm をダウンロード](/ja/download#anyterm) · [GitHub](https://github.com/geek-fun/AnyTerm)
