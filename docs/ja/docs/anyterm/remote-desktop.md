---
title: "AnyTerm | リモートデスクトップ"
description: "Windows セッションには RDP、対応ホストの画面共有には VNC を使えます。接続先でサービスが有効か確認します。"
outline: [2, 3]
---

# リモートデスクトップ

Windows セッションには RDP、対応ホストの画面共有には VNC を使えます。接続先でサービスが有効か確認します。

## デスクトップを開く

1. 一時的な接続は **Sessions → + → Remote desktop** から開始します。繰り返し使う場合はホストにプロトコルを追加します。
2. RDP は通常 3389 番ポートを使い、TLS とネットワークレベル認証が必要です。VNC は通常 5900 番です。実際のポートと認証方式を確認してください。
3. 直接接続か、SSH ホストのループバック上のサービスに接続する SSH 経路を選びます。証明書の指紋を照合してください。従来の VNC は SSH 経由か隔離されたネットワークでのみ使います。

<DocsFigure src="/anyterm/desktop-en.webp" :crop="[550, 96, 896, 1037]" alt="RDP のクイック接続設定" caption="経路、RDP アカウント、解像度、閲覧専用の設定を確認できます。" :width="1984" :height="1200" eager />

## 操作権の扱い

確認だけなら **View only** で開始します。操作時は画面をクリックしてキー入力を送り、Ctrl + Alt + G で解除します。

現地のユーザーが操作を引き継いだ場合は、再接続前に相談します。共有している SSH を切断すると、その経路のデスクトップも切断されます。

## 関連ガイド

<div class="docs-section-links">

- [ホストと踏み台](/ja/docs/anyterm/hosts-and-routes)
- [トラブルシューティング](/ja/docs/anyterm/troubleshooting)

</div>
