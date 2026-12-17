---
layout: dockit-landing
title: DocKit | AI エージェント搭載の NoSQL デスクトップクライアント
description: "DocKit は MongoDB、Elasticsearch、OpenSearch、DynamoDB、EasySearch に対応したオープンソースの NoSQL クライアントです。Community は無料で、Ultimate では AI エージェントと MCP が使えます。"
ogImage: https://www.geekfun.club/og/dockit-en.png

landing:
  category: "NoSQL GUI クライアント"
  intro: "MongoDB、Elasticsearch、OpenSearch、DynamoDB、EasySearch を 1 つのオープンソースのデスクトップアプリで操作できます。レコードが見つからないときは、DocKit Ultimate の AI エージェントが複数のデータベースを調べます。"
  download: "{os} 版をダウンロード"
  trial: "無料で試す"
  trial7: "Ultimate を 7 日間無料で試す"
  free: "無料・オープンソース"
  alt:
    elasticsearch: "Elasticsearch のクエリ、JSON レスポンス、AI アシスタントがまとめた都市別の集計結果。"
    mongodb: "DocKit の MongoDB エディタでドキュメントを展開し、ネストしたフィールドを表示"
    dynamodb: "DocKit の PartiQL クエリと結果表に並ぶ DynamoDB の項目"
    opensearch: "DocKit の OpenSearch 管理画面に表示されたエイリアス catalog-live、インデックスの状態、ドキュメント数"
    easysearch: "EasySearch クラスターを含む DocKit の保存済み接続一覧"
    builder: "DynamoDB のビジュアルクエリ画面に表示されたパーティションキー、フィルター、検索結果"
    cluster: "DocKit で確認できる Elasticsearch のノード別メモリ使用量、ディスク使用量、インデックスの状態"
    collections: "DocKit の MongoDB 管理画面でコレクションごとの容量とドキュメント数を比較"
    history: "DocKit のクエリ履歴で選択した Elasticsearch リクエストと JSON 本文"
    files: "DocKit のファイル画面で .mongo、.partiql、.search の各ファイルに異なるアイコンが付き、orders.partiql が選択されている様子"
  play: "デモを再生"
  zoom: "画像を拡大"
  close: "閉じる"
  studio: "どの接続をエージェントに使わせるか、どの操作に承認が必要かを設定できます。質問したあとに各ステップを開くと、実行したクエリとその結果を確認できます。"
  explore:
    - "データ分析"
    - "11 月に 4 地域で決済された注文は 14,500 件。返金件数が最も多かったのはどの地域ですか？ 返金率が 3% を超えた地域も教えてください。"
  diagnose:
    - "原因調査"
    - "TR-284 の在庫は MongoDB では 42 点、Elasticsearch では 0 点です。なぜショップで検索しても商品が出てこないのでしょうか？"
  manage:
    - "データ管理"
    - "倉庫別に未処理の注文を新しい順に表示するため、エージェントが複合インデックスを提案します。作成を承認する前に、フィールドとソート順を確認できます。"
  bridge:
    - "MCP"
    - "MCP 経由で Codex を DocKit に接続します。読み取り専用にすると、Codex はスキーマの確認やデータの検索はできますが、データの変更はできません。"
  sample: "デモではサンプルデータと架空の会話を使っています。"
  models: "OpenAI、Anthropic、DeepSeek にはご自身の API キーで接続できます。ローカルモデルには Ollama または LM Studio を使えます。"
  databases: "5 種類のデータベースに 1 つのアプリで接続"
  elasticsearch:
    - "絞り込みの結果を確認"
    - "左側で条件を変え、右側で JSON レスポンスを確認します。エディタはインデックスのマッピングを基にフィールド名を補完します。よく使うリクエストは .search ファイルに保存できます。"
    - "Elasticsearch のクエリエディタ"
    - "Kibana と比較"
  mongodb:
    - "ネストしたフィールドを編集"
    - "結果からドキュメントを展開すれば、別のシェルを開かずにネストしたフィールドの値を編集できます。"
    - "MongoDB のクエリ例"
    - "MongoDB Compass と比較"
  dynamodb:
    - "パーティションキーで検索"
    - "PartiQL を書くか、画面でパーティションキーと条件を選びます。結果をページごとに確認しながら表の中で項目を編集できます。"
    - "DynamoDB のクエリ例"
    - "Dynobase と比較"
  opensearch:
    - "本番の検索はどのインデックスを使う？"
    - "この例では catalog-live が catalog-v42 を指しています。エディタで GET /_alias を実行すると参照先がわかります。Ultimate の管理画面なら、エイリアス、ドキュメント数、インデックスの状態を一覧できます。"
    - "OpenSearch のインデックス管理"
    - "OpenSearch Dashboards と比較"
  easysearch:
    - "クラスターごとに接続を設定"
    - "EasySearch を選び、アドレスとポートを入力します。基本認証か API キーで接続をテストしてから、エディタを開きます。"
    - "EasySearch に接続"
  work: "日常の開発と運用に使う機能"
  editor:
    - "クエリエディタと入力補完"
    - "ES|QL エディタに shipping_ と入力すると、該当するフィールドが候補に出ます。デモでは shipping_region を選び、配送日数が 5 日を超えた注文 342 件を地域別に集計します。"
  builder:
    - "ビジュアルクエリ"
    - "DynamoDB のテーブルやインデックスをキーで絞り込めます。パーティションキーが空欄なら、Scan の実行前に警告が出ます。"
  cluster:
    - "クラスターの状態"
    - "Elasticsearch のクラスターは緑ですが、coord-2 のメモリ使用率は 94% です。Ultimate では、JVM ヒープ、メモリ、ディスクの使用率をノード間で比較できます。"
  collections:
    - "コレクション統計"
    - "この例では、商品 99 件が占める容量は注文 100 件のほぼ 2 倍です。Ultimate では MongoDB のコレクションごとにドキュメント数と使用容量を比較できます。"
  export:
    - "一括インポートとエクスポート"
    - "Community ではクエリ結果を CSV または JSON で保存できます。Ultimate ではフィールドの対応を指定して、ファイルとデータベースの間でデータを一括転送できます。転送はバックグラウンドで進みます。"
  history:
    - "クエリ履歴"
    - "履歴でクエリに星を付けると、次に同じ接続を開いたときにすぐ再実行できます。"
  files:
    - "ローカルファイル"
    - ".search、.mongo、.partiql ファイルをコードと一緒に保存し、別々のタブで開いてリクエストを比較できます。"
  privacy: "どのデータが端末に残りますか？"
  local: "DocKit はリクエストとクエリ履歴を端末に保存します。オフラインでファイルを編集し、クエリを実行するときに再接続できます。"
  cloud: "Ollama や LM Studio なら端末上でモデルを実行できます。クラウドモデルでは、質問やスキーマ、クエリ結果がプロバイダーに送られる場合があります。"
  permissions: "AI の権限を確認"
  settings: "DocKit の設定でモデルのプロバイダーを選択します。"
  plans: "Community と Ultimate"
  community: "DocKit Community では、ログインせずに 5 種類のデータベースに接続できます。クエリの入力補完や画面上のフィルターを使い、結果を CSV または JSON で保存できます。"
  cost: "月額 9.90 米ドルまたは年額 99 米ドル"
  ultimate: "Ultimate は 1 つの契約で DocKit と SqlKit の両方に使えます。DocKit では Agentic Data Studio、MCP ブリッジ、クラスター管理、一括インポートとエクスポートが利用できます。"
  pricing: "プランを比較"
  questions: "よくある質問"
  final: "DocKit をダウンロード"
  install: "インストール方法"
  faq:
    - question: "DocKit とは何ですか？"
      answer: "DocKit は macOS、Windows、Linux で使えるオープンソースの NoSQL クライアントです。クエリを編集したり、ドキュメントの中身を確認したり、接続先ごとの結果を比較したりできます。"
    - question: "DocKit は無料のオープンソースソフトウェアですか？"
      answer: "はい。DocKit Community は Apache 2.0 ライセンスで公開されており、無料で使えます。データベースへの接続やクエリの実行にアカウントは不要です。"
    - question: "DocKit はどのデータベースに対応していますか？"
      answer: "MongoDB、DynamoDB、Elasticsearch、OpenSearch、EasySearch に対応します。PostgreSQL や MySQL には SqlKit をご利用ください。"
      link: { text: "SqlKit", path: "/products/sqlkit/" }
    - question: "AI を使わずにクエリを実行できますか？"
      answer: "はい。Community なら、モデルの設定も有料契約も不要です。自分でクエリを書いて実行できます。"
    - question: "DocKit でローカル AI モデルを使えますか？"
      answer: "はい。DocKit Ultimate で Ollama または LM Studio を選び、ローカルサーバーのアドレスを指定します。クラウドサービスの API キーは不要です。"
    - question: "DocKit で MCP を使うには Ultimate が必要ですか？"
      answer: "はい。DocKit の MCP ブリッジで保存済みの接続を使うには、Ultimate でログインするか、7 日間の無料トライアルを開始してください。Data Studio Agent の MCP パッケージ自体はオープンソースです。"
    - question: "エージェントはデータを変更できますか？"
      answer: "データベースのアカウントと DocKit の AI 権限の両方で書き込みを許可した場合に限ります。調査だけなら読み取り専用にしてください。Agentic Data Studio の Ask モードでは、書き込み前に変更内容を確認できます。"
    - question: "SqlKit に別の契約が必要ですか？"
      answer: "不要です。両方のアプリで同じ Ultimate アカウントを使ってログインしてください。"
---
