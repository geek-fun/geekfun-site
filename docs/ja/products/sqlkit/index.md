---
title: "オープンソースの SQL GUI クライアント | SqlKit"
description: "MySQL、PostgreSQL、SQL Server、Oracle、SQLite などに接続し、テーブルの閲覧、SQL の実行、結果の出力ができます。macOS、Windows、Linux に対応。"
layout: product
showBody: true
titleTemplate: false
ogImage: https://www.geekfun.club/og/sqlkit-en.png
ogImageAlt: SqlKit
head:
  - - script
    - type: application/ld+json
    - |
      {"@context": "https://schema.org", "@type": "SoftwareApplication", "name": "SqlKit", "description": "MySQL、PostgreSQL、SQL Server、Oracle、SQLite などに接続し、テーブルの閲覧、SQL の実行、結果の出力ができます。macOS、Windows、Linux に対応。", "url": "https://www.geekfun.club/ja/products/sqlkit/", "applicationCategory": "DeveloperApplication", "operatingSystem": "macOS, Windows, Linux", "downloadUrl": "https://www.geekfun.club/ja/download#sqlkit", "screenshot": "https://www.geekfun.club/sqlkit-client-ui.png", "sameAs": "https://github.com/geek-fun/sqlkit", "offers": {"@type": "Offer", "name": "Community", "price": "0", "priceCurrency": "USD"}}
hero:
  name: SqlKit
  headline: "オープンソースの SQL GUI クライアント"
  tagline: "MySQL、PostgreSQL、SQL Server、Oracle、SQLite などに接続し、テーブルの閲覧、SQL の実行、結果の出力ができます。macOS、Windows、Linux に対応。"
  logo: /sqlkit-icon.webp
  screenshot: /sqlkit-client-ui.webp
  actions:
    - text: "ダウンロード"
      link: "/ja/download#sqlkit"
      theme: brand
    - text: "ドキュメント"
      link: "/ja/docs/sqlkit/"
      theme: alt
---

## データベースに接続する

SqlKit は MySQL、PostgreSQL、SQL Server、SQLite のドライバーを内蔵しています。Oracle への接続には JDBC を使います。お使いのデータベースのガイドで、接続に必要な項目と接続確認用のクエリを確認できます。

[MySQL](/ja/docs/sqlkit/mysql-gui-client) · [PostgreSQL](/ja/docs/sqlkit/postgresql-gui-client) · [SQL Server](/ja/docs/sqlkit/sql-server-gui-client) · [Oracle Database](/ja/docs/sqlkit/oracle-gui-client) · [SQLite](/ja/docs/sqlkit/sqlite-gui-client)

## SQL を書いて結果を保存する

[SqlKit の機能ガイド](/ja/docs/sqlkit/capabilities)で、画面を見ながら SQL エディター、ER 図、データ転送、AI、MCP の使い方を確認できます。

[SqlKit をインストール](/ja/docs/sqlkit/installation)し、[接続を登録](/ja/docs/sqlkit/connect-to-database)したら、[SQL エディター](/ja/docs/sqlkit/query-editor)を開きます。テーブルの行はオブジェクトツリーから開けます。クエリの結果は CSV や JSON に出力でき、SQL はファイルに保存できます。ほかのエンジンについては[対応データベースとドライバー（英語）](/docs/sqlkit/supported-databases)を参照してください。

## よくある質問

**SqlKit はどのデータベースに対応していますか？**
PostgreSQL、MySQL、SQL Server、Oracle、SQLite、DuckDB、ClickHouse、Snowflake、BigQuery を含む 68 種類の接続プロファイルに対応し、Rust ネイティブドライバー、JDBC ブリッジ、HTTP ブリッジで接続できます。

**SqlKit は無料で使えますか？**
はい。Apache 2.0 の Community 版は接続数無制限で永久無料です。GEEKFUN Data Studio Ultimate（月額 USD 9.90 または年額 USD 99.00、7 日間無料トライアル）で手持ちの LLM を使う AI エージェント、MCP ブリッジ、ER 図、一括転送が使えます。

**ローカル LLM でオフライン利用できますか？**
データベース操作はすべてオフラインで動作します。Ollama や LM Studio を接続すれば AI クエリ作成もオフラインで使え、認証情報は OS のキーチェーンに保存されます。
