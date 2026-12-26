---
title: "AnyTerm | ターミナルと tmux"
description: "シェルのマーカーで失敗したコマンドを調べます。接続が途切れそうなときは、あらかじめリモートの tmux で作業を始めます。"
outline: [2, 3]
---

# ターミナルと tmux

シェルのマーカーで失敗したコマンドを調べます。接続が途切れそうなときは、あらかじめリモートの tmux で作業を始めます。

## コマンドを確認する

1. SSH ペインで **Session activity → Settings** を開きます。自動モードでマーカーが検出されない場合は Bash 4.4+、Zsh、Fish のいずれかを選び、通常の SSH タブを開き直します。
2. チェックを実行し、対象のペインで **Commands** を開きます。直近の出力と、取得できた場合は実行時間や終了コードが表示されます。
3. 履歴を有効にしてプロンプトに 2 文字入力します。Alt + 右矢印（Mac は Option）で候補を採用し、Esc で閉じます。

<DocsFigure src="/anyterm/activity-en.webp" :crop="[664, 228, 1152, 1044]" alt="セッション履歴の失敗したヘルスチェック" caption="終了コード 1 のチェックを選び、出力を共有する前に内容を確認します。" :width="2480" :height="1500" eager />

## tmux で作業を続ける

接続先に tmux をインストールし、**Session activity → tmux** で新規セッションを作ってからビルドを始めます。標準設定では Ctrl+B の後に D で離脱できます。再接続したら一覧を更新して **Attach** を選びます。

<DocsFigure src="/anyterm/tmux-en.webp" :crop="[660, 410, 1160, 680]" alt="離脱中の tmux セッション build" caption="build の横にある Attach を選ぶと、元のセッションに戻れます。" :width="2480" :height="1500" />

**Restore and connect** で配置は復元できますが、通常のシェルは新規起動します。サーバーを再起動すると tmux も終了する場合があります。

## 関連ガイド

<div class="docs-section-links">

- [SFTP とファイル編集](/ja/docs/anyterm/sftp)
- [AI アシスタント](/ja/docs/anyterm/assistant)

</div>
