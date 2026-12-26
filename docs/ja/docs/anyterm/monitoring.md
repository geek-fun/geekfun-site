---
title: "AnyTerm | モニタリング"
description: "個別の端末を開かずに複数の SSH ホストの負荷を比較し、1 台の履歴を詳しく確認します。"
outline: [2, 3]
---

# モニタリング

個別の端末を開かずに複数の SSH ホストの負荷を比較し、1 台の履歴を詳しく確認します。

## 監視対象を選ぶ

1. ホストの操作メニューから **Watch host** を選びます。比較したいマシンを順に追加します。
2. **Monitoring** で更新間隔を選び、**Start monitoring** を押します。認証を済ませ、数回の計測を待ちます。
3. 負荷の高い行を選択し、同じ時間帯の CPU、メモリ、ディスク、ネットワークを照らし合わせます。

<DocsFigure src="/anyterm/monitor-en.webp" alt="CPU 履歴と 4 台のホストの指標" caption="比較表の上に選択中のホストの推移が表示されます。" :width="2480" :height="1500" eager />

## 欠測を見分ける

直近の計測時刻を確認します。収集に失敗した場合や一時停止中は古い値が残ります。作業後は収集を一時停止できます。

1 台だけ応答しない場合は SSH 経路とアカウントをテストし、リモートコマンドを実行できるか、計測コマンドが利用できるかを確認します。

## 関連ガイド

<div class="docs-section-links">

- [初めての SSH 接続](/ja/docs/anyterm/first-ssh-connection)
- [トラブルシューティング](/ja/docs/anyterm/troubleshooting)

</div>
