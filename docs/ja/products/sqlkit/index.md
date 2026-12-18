---
title: "オープンソースの SQL GUI クライアント | SqlKit"
description: "GEEKFUN の SqlKit は、macOS、Windows、Linux で使えるオープンソースの SQL クライアントです。PostgreSQL、MySQL、SQL Server で実行計画を確認し、自分の AI モデルで SQL を書けます。"
layout: product
showBody: sqlkit
titleTemplate: false
ogImage: https://www.geekfun.club/og/sqlkit-en-agentic.png
ogImageAlt: "SqlKit の SQL エディタと AI アシスタント"
head:
  - - script
    - type: application/ld+json
    - |
      {"@context": "https://schema.org", "@type": "SoftwareApplication", "name": "SqlKit", "author": {"@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club"}, "description": "GEEKFUN の SqlKit は、macOS、Windows、Linux で使えるオープンソースの SQL クライアントです。PostgreSQL、MySQL、SQL Server で実行計画を確認し、自分の AI モデルで SQL を書けます。", "url": "https://www.geekfun.club/ja/products/sqlkit/", "applicationCategory": "DeveloperApplication", "operatingSystem": "macOS, Windows, Linux", "downloadUrl": "https://www.geekfun.club/ja/download#sqlkit", "screenshot": "https://www.geekfun.club/sqlkit-client-ui.webp", "sameAs": "https://github.com/geek-fun/sqlkit", "offers": {"@type": "Offer", "name": "Community", "price": "0", "priceCurrency": "USD"}}
hero:
  name: SqlKit
  headline: "オープンソースの SQL GUI クライアント"
  tagline: "すべての SQL データベースを、ひとつのデスクトップアプリで。GEEKFUN の SqlKit なら、macOS、Windows、Linux で PostgreSQL、MySQL、SQL Server を操作できます。"
  logo: /sqlkit-icon.webp
  screenshot: /sqlkit-client-ui.webp
  screenshotSize: [2944, 1952]
  screenshotAlt: "MySQL、PostgreSQL、ClickHouse、SQL Server の接続タブ。選択中の PostgreSQL で AI アシスタントが SQL の作成を手伝います。"
  actions:
    - { installer: sqlkit }
    - { text: "Ultimate を有効化", link: "https://console.geekfun.club/subscribe?intent=trial", theme: "alt", external: true }

platforms:
  title: "対応プラットフォーム"
  items:
    - { name: macOS, logo: /platform/platform-macos.svg }
    - { name: Windows, logo: /platform/platform-windows.svg }
    - { name: Linux, logo: /platform/platform-linux.svg }

cta:
  title: "いつものデータベースで SqlKit を試す"
  body: "Community は無料です。Ultimate の 7 日間無料トライアルには Agentic Data Studio も含まれます。"
  actions:
    - { installer: sqlkit }
    - { text: "Ultimate を有効化", link: "https://console.geekfun.club/subscribe?intent=trial", theme: "alt", external: true }

landing:
  anchors:
    work: "sql-を書いて結果を保存する"
    databases: "データベースに接続する"
    faq: "よくある質問"
  zoom: "スクリーンショットを拡大"
  close: "閉じる"
  prompt: "「11 月に配送の遅れが最も多かった倉庫は？」"
  example: "Data Studio が読み取り専用で配送データを調べたところ、オークランド倉庫で 225 件の遅延がありました。続けて配送業者別の内訳を聞くと、そのうち 154 件（68.4%）は Northline の配送分でした。"
  studioLearn: "AI による SQL 作成の例（英語）"
  sample: "画面のデータと会話は架空の例です。"
  featuresGuide: "機能ガイドを読む"
  modules:
    studio:
      title: "Agentic Data Studio"
      summary: "普段の言葉でデータを検索したり、更新したりできます。配送遅延の判定基準を接続設定に保存しておけば、「遅延が最も多い配送会社は？」と聞くだけです。"
      alt: "オークランド倉庫の配送件数と遅延率を業者別に集計した画面。"
      link: "モデルを設定する"
      features:
        chat: "対話でデータベースを操作"
        context: "業務ルールを反映"
        models: "クラウドとローカルのモデル"
        approval: "変更を実行前に承認"
    connections:
      title: "接続の管理"
      summary: "MySQL で注文を調べ、PostgreSQL で出荷記録を確認しても、各タブにクエリと結果が残ります。Ultimate では SSH プロファイルで踏み台のアドレスを変更すると、その設定を使うすべての接続に反映されます。"
      alt: "保存済みの接続 12 件、SSH プロファイル 3 件、MySQL、PostgreSQL、ClickHouse、SQL Server のアクティブなセッション 4 件。"
      link: "接続を追加"
      features:
        sources: "複数の接続先"
        sshProfiles: "SSH プロファイルの管理"
        search: "名前・ホスト・種類で検索"
        views: "グリッドとリスト表示"
        test: "接続テスト"
        sessions: "接続中のセッション"
    editor:
      title: "スキーマに基づく自動補完付き SQL エディタ"
      summary: "SQL を入力すると、接続中のデータベースのテーブル名や列名が候補に出ます。選択した部分だけを実行したり、以前のクエリを履歴から探したりできます。"
      alt: "SQL エディタと配送遅延率順の集計結果。"
      link: "SQL エディタの使い方"
      features:
        complete: "テーブル名・列名の候補"
        syntax: "構文の色分け"
        tabs: "接続ごとのタブ"
        format: "SQL の整形"
        run: "選択範囲の実行"
        saved: "お気に入りと実行履歴"
    plan:
      title: "実行計画の可視化"
      summary: "F6 キーで PostgreSQL の実行計画を開くと、推定コストが最も高い処理に印が付きます。この例では最後の並べ替えです。"
      alt: "PostgreSQL の結合と並べ替えの実行計画。"
      link: "実行計画を見る"
      features:
        tree: "実行計画ツリー"
        cost: "最大コストの処理"
        summary: "実行計画の概要"
        raw: "元の出力"
    grid:
      title: "テーブルの閲覧と編集"
      summary: "オークランドからの出荷のうち、Northline が配送を担当し、到着が遅れた 154 件に絞り込みます。Ultimate ではサイドバーの AI アシスタントに WHERE 句の作成を頼めます。"
      alt: "出荷日と配達日が並ぶテーブルと、AI アシスタントが提案した絞り込み条件。"
      link: "行を絞り込む"
      features:
        search: "テーブル全体の検索"
        filter: "列や SQL で絞り込み"
        sort: "複数列で並べ替え"
        edit: "行の編集と複製"
        json: "JSON ビューア"
        export: "結果のエクスポート"
    diagram:
      title: "対話型 ER 図"
      summary: "JOIN の条件を書く前に、出荷テーブルから注文、倉庫、配送業者の各テーブルへ外部キーをたどれます。"
      alt: "8 つのテーブルを結ぶ ER 図。"
      link: "スキーマを調べる"
      features:
        relations: "外部キーの表示"
        related: "関連テーブルの強調"
        arrange: "ドラッグで配置変更"
        open: "ダブルクリックで開く"
    ssh:
      title: "SSH トンネル"
      summary: "踏み台サーバーの設定を SSH プロファイルに保存すると、同じサーバーを経由するほかの接続にも使えます。"
      alt: "SSH エージェントを選択した踏み台サーバーの設定。"
      link: "SSH の設定"
      features:
        hops: "多段接続"
        auth: "鍵・エージェント・パスワード"
        alias: "SSH ホストの別名"
        proxy: "HTTP CONNECT プロキシ"
    mcp:
      title: "MCP で開発ツールと接続"
      summary: "Codex、Claude Code、Cursor などの開発ツールを MCP 経由で SqlKit に接続できます。スキーマの確認や読み取り専用クエリの権限は接続ごとに設定でき、パスワードは手元に残ります。"
      alt: "Codex の設定コマンドと読み取り専用権限。"
      link: "MCP の設定"
      features:
        agents: "複数のコーディングエージェントに対応"
        setup: "設定コマンド"
        inspect: "スキーマの確認"
        read: "読み取り専用クエリ"
        policy: "接続ごとの権限"
        clients: "接続中のクライアント"
  extras:
    title: "その他の SQL ツール"
    jdbc:
      title: "JDBC ドライバー"
      body: "JDBC 接続に必要な Java ランタイムとドライバーは SqlKit からダウンロードできます。"
    tls:
      title: "TLS 証明書"
      body: "独自の CA でサーバーを検証するほか、クライアント証明書も設定できます。"
    ddl:
      title: "DDL ビューア"
      body: "テーブルやビューの CREATE 文をコピーできます。"
    create:
      title: "テーブル作成画面"
      body: "列やキー、既定値を指定して、テーブルを作成する前に SQL を確認します。"
    keyboard:
      title: "キーボードショートカット"
      body: "⌘ + Enter または Ctrl + Enter でカーソル位置の SQL 文を実行します。"
    themes:
      title: "ライト・ダークテーマ"
      body: "配色はシステムに合わせるか、SqlKit だけライトまたはダークに設定できます。"
    local:
      title: "ローカルファイル"
      body: "SQLite データベースを開いたり、SQL スクリプトを手元に保存したりできます。"
    transfer:
      title: "一括インポートとエクスポート"
      body: "CSV、JSONL、SQL、Excel のインポートでは、列を対応付けてからテストできます。"
    assistant:
      title: "AI アシスタント"
      body: "サイドバーの AI アシスタントが、スキーマに合う SQL の作成やエラーの原因調査を手伝います。"
  databases:
    title: "対応データベース"
    guide: "データベースとドライバーの一覧（英語）"
  install: "インストール"
  query: "最初のクエリを実行"
  compare:
    title: "DBeaver より軽い SQL クライアント"
    body: "M5 Mac で最初のウィンドウが開くまでの時間は、中央値で SqlKit が 0.35 秒、DBeaver Community が 2.76 秒でした。独自の JDBC ドライバーや保存済みの転送設定を使っている場合は、移行前に SqlKit で動作を確認してください。"
    download: "DMG サイズ"
    window: "画面表示まで"
    memory: "待機時メモリ"
    note: "同じ Mac でデータベースに接続せず、各アプリを 5 回ずつ起動しました。DMG は SqlKit がユニバーサル版、DBeaver が Apple シリコン版です。"
    guide: "比較と測定方法を読む（英語）"
  questions: "よくある質問"
  docs: "SqlKit ドキュメント"
  faq:
    - question: "無料で何ができますか？"
      answer: "SqlKit Community は Apache 2.0 ライセンスのオープンソースです。保存できる接続数に上限はありません。SQL の編集や実行計画の確認のほか、結果を CSV や JSON に書き出すこともできます。"
    - question: "Ultimate で使える機能は？"
      answer: "1 つの契約で SqlKit と DocKit の両方を使えます。SqlKit では AI アシスタント、Agentic Data Studio、MCP、SSH トンネル、ER 図、一括データ転送が利用できます。無料で 7 日間試せます。"
      link: ["プランを比較","/pricing"]
    - question: "Linux で MySQL と SQL Server に接続するには Java が必要ですか？"
      answer: "必要ありません。Linux、macOS、Windows 版には MySQL、SQL Server、PostgreSQL のドライバーが付属しています。ほかのデータベースで JDBC が必要な場合は、SqlKit から Java ランタイムとドライバーをダウンロードできます。"
      link: ["接続の追加","connect-to-database"]
    - question: "Ollama や LM Studio をオフラインで使えますか？"
      answer: "はい。必要なモデルとドライバーを先にダウンロードします。ローカルサーバーを起動し、SqlKit Ultimate でモデルを選んで SQLite などのローカルデータベースを開きます。リモート接続にはネットワークが必要です。"
      link: ["ローカルモデルの設定","agentic-datastudio"]
    - question: "Codex や Claude Code に読み取りだけを許可するには？"
      answer: "SqlKit Ultimate で AI の既定の権限を「アクセスなし」にし、共有する接続だけを「読み取り専用」にします。開発ツールに MCP ブリッジを登録すれば、パスワードをコピーせずに保存済みの接続を使えます。"
      link: ["MCP ブリッジの設定","mcp-bridge"]
    - question: "AI の提供元に何が送られますか？"
      answer: "質問やスキーマの情報、クエリ結果がモデルの提供元に送られる場合があります。データベースの認証情報は端末に残ります。エージェントにどの接続で何を許可するかは、接続ごとに設定できます。"
      link: ["AI の権限を確認する","ai-permissions"]
    - question: "MongoDB や DynamoDB の管理には何を使えばよいですか？"
      answer: "NoSQL 専用の DocKit なら、無料の Community 版で MongoDB、DynamoDB、Elasticsearch、OpenSearch、EasySearch を管理できます。"
      link: ["DocKit を見る","/products/dockit/"]
---
