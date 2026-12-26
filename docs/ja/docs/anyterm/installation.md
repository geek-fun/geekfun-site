---
title: "AnyTerm | インストール"
description: "ご利用の OS に合うパッケージを選び、初回起動時に保管庫を設定します。SSH 接続に GEEKFUN アカウントは不要です。"
outline: [2, 3]
---

# インストール

ご利用の OS に合うパッケージを選び、初回起動時に保管庫を設定します。SSH 接続に GEEKFUN アカウントは不要です。

[AnyTerm をダウンロード](/ja/download#anyterm) · [GitHub Releases](https://github.com/geek-fun/AnyTerm/releases)

## OS 別の手順

- **macOS** · Apple シリコンと Intel 共通の `.dmg` を開き、AnyTerm を「アプリケーション」にドラッグしてから起動します。
- **Windows x64** · 通常は `.exe` を実行します。管理者が配布する場合は `.msi` も選べます。同じバージョンなら片方で十分です。
- **Linux x86-64** · Debian と Ubuntu は `.deb`、Fedora と RHEL は `.rpm` を選びます。AppImage はファイルのプロパティで実行を許可して開きます。

<DocsFigure src="/anyterm/vault-en.webp" :crop="[568, 173, 848, 854]" alt="認証情報のロック解除モードの選択肢" caption="初回起動時に、この端末でのロック解除方法を選びます。" :width="1984" :height="1200" eager />

## 初回起動

保管庫のロック解除方法を選びます。本番環境の認証情報を追加する前に、マスターパスワードと復旧キーを別々に保存してください。

**Hosts** を開きます。OpenSSH の設定があれば **Import hosts** で内容を確認できます。手動で SSH 接続を追加することもできます。

## 関連ガイド

<div class="docs-section-links">

- [認証情報の保管庫](/ja/docs/anyterm/credential-vault)
- [初めての SSH 接続](/ja/docs/anyterm/first-ssh-connection)

</div>
