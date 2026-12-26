---
title: "AnyTerm | SFTP とファイル編集"
description: "SSH 接続を使って SFTP でファイルを開けます。アップロードや保存の前に実際のアカウントとパスを確認してください。"
outline: [2, 3]
---

# SFTP とファイル編集

SSH 接続を使って SFTP でファイルを開けます。アップロードや保存の前に実際のアカウントとパスを確認してください。

## リモートファイルを編集する

1. 接続中の端末の分割メニューで **Open Files alongside** を選びます。サーバーで SFTP サブシステムが必要です。
2. 読み取り可能なディレクトリを開き、一覧上部の接続先と端末を見比べます。小さなテキストファイルで試しましょう。

<DocsFigure src="/anyterm/files-en.webp" alt="Edge API の SFTP ファイル一覧" caption="パスの上にあるアカウントを確認します。ここでは demo が /srv/edge を開いています。" :crop="[1208, 154, 1272, 1280]" :width="2480" :height="1500" eager />

3. テストファイルを編集して保存し、開き直して確認します。転送状況や競合は **Transfers** で確認できます。

<DocsFigure src="/anyterm/editor-en.webp" :crop="[420, 130, 1640, 1240]" alt="リモートエディターで開いた README.md" caption="保存する前に、エディターの上にあるフルパスとアカウントを確認します。" :width="2480" :height="1500" />

## 端末で別のマシンに移った場合

ディレクトリの追従にはシェルのマーカーを使います。端末内でさらに SSH 接続したりコンテナに入ったりしても、ファイルの接続先は元のサーバーのままです。新しい接続先は別途開いてください。

他のプロセスが更新した場合は再読み込みして比較します。転送結果が不明な場合は再試行前に保存先を確認します。

## 関連ガイド

<div class="docs-section-links">

- [ターミナルと tmux](/ja/docs/anyterm/terminal-and-tmux)
- [ホストと踏み台](/ja/docs/anyterm/hosts-and-routes)

</div>
