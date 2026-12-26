---
title: "AnyTerm | 初めての SSH 接続"
description: "接続先のアドレス、SSH ポート、ユーザー名、ホスト鍵のフィンガープリントを管理者に確認します。"
outline: [2, 3]
---

# 初めての SSH 接続

接続先のアドレス、SSH ポート、ユーザー名、ホスト鍵のフィンガープリントを管理者に確認します。

## 端末を開く

1. **Hosts** の **+** からホストを追加し、識別しやすい名前と実際のアドレスを入力します。画像のアドレスは説明用です。
2. **SSH** を追加し、指定のポート（通常は 22）とユーザー名を入力します。パスワード、保存済みの鍵、秘密鍵ファイル、SSH エージェントから利用できる方法を選んで保存します。
3. ホストの **SSH** を選択します。フィンガープリント全体を信頼できる経路で入手した値と照合し、異なる場合は接続を中止してください。

<DocsFigure src="/anyterm/setup-en.webp" :crop="[606, 140, 1268, 1220]" alt="Edge API の SSH 設定" caption="接続先のアドレスとユーザー名を入力します。SSH の標準ポートは 22 です。" :width="2480" :height="1500" eager />

## 接続先を確認する

Linux や macOS のサーバーでは、次の読み取り専用コマンドでユーザー名、ホスト名、作業ディレクトリを確認できます。

```sh
whoami
hostname
pwd
```

<DocsFigure src="/anyterm/identity-en.webp" :crop="[360, 0, 1070, 630]" alt="ログイン先と作業ディレクトリの確認" caption="この例ではユーザー demo が edge にログインし、/srv/edge で作業しています。" :width="2480" :height="1500" />

意図と異なるユーザーなら接続を閉じ、ホストのカードから正しいアカウントを選び直します。

## 関連ガイド

<div class="docs-section-links">

- [ホストと踏み台](/ja/docs/anyterm/hosts-and-routes)
- [SFTP とファイル編集](/ja/docs/anyterm/sftp)

</div>
