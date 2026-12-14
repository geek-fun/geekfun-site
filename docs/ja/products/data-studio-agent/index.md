---
title: "Data Studio Agent | データベース向け MCP サーバー"
description: "Data Studio Agent は Claude Code や Cursor などからデータベースを検索できるオープンソースの MCP サーバーです。エージェントはスキーマを調べ、クエリを実行し、何をしたかを説明できます。"
layout: product
showBody: true
titleTemplate: false
head:
  - - script
    - type: application/ld+json
    - |
      {"@context": "https://schema.org", "@type": "SoftwareApplication", "name": "Data Studio Agent", "alternateName": ["data-studio-mcp", "Data Studio MCP Server"], "description": "Data Studio Agent は Claude Code や Cursor などからデータベースを検索できるオープンソースの MCP サーバーです。", "url": "https://www.geekfun.club/ja/products/data-studio-agent/", "inLanguage": "ja", "applicationCategory": "DeveloperApplication", "operatingSystem": "macOS, Windows, Linux", "offers": {"@type": "Offer", "name": "Community", "price": "0", "priceCurrency": "USD", "url": "https://www.geekfun.club/ja/pricing"}, "downloadUrl": "https://www.npmjs.com/package/@geek-fun/data-studio-mcp", "author": {"@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club"}, "license": "https://github.com/geek-fun/data-studio-agent/blob/master/LICENSE", "sameAs": ["https://github.com/geek-fun/data-studio-agent", "https://www.npmjs.com/package/@geek-fun/data-studio-mcp"]}
hero:
  name: Data Studio Agent
  headline: "データベース向け MCP サーバー"
  tagline: "Data Studio Agent は Claude Code や Cursor などからデータベースを検索できるオープンソースの MCP サーバーです。エージェントはスキーマを調べ、クエリを実行し、何をしたかを説明できます。"
  actions:
    - text: "インストール方法を見る"
      link: /ja/download#developer-tools
      theme: brand
install:
  title: "インストール"
  note: "DocKit または SqlKit（必要なら両方）をインストールして起動し、データベースに接続します。有効な GEEKFUN Data Studio Ultimate の契約が必要です。サーバーは実行中のアプリを自動で検出します。"
  tabs:
    - label: Codex
      icon: /agent-logos/codex-logo.png
      command: "codex mcp add data-studio -- npx -y @geek-fun/data-studio-mcp@latest"
    - label: Claude Code
      icon: /agent-logos/claude-code-logo.png
      command: "claude mcp add --transport stdio data-studio -- npx -y @geek-fun/data-studio-mcp@latest"
    - label: Cursor
      icon: /agent-logos/cursor-logo.png
      command: "// .cursor/mcp.json (project) or ~/.cursor/mcp.json (global)\n{\n  \"mcpServers\": {\n    \"data-studio\": {\n      \"command\": \"npx\",\n      \"args\": [\"-y\", \"@geek-fun/data-studio-mcp@latest\"]\n    }\n  }\n}"
    - label: Windsurf
      icon: /agent-logos/windsurf-logo.png
      command: "// ~/.codeium/windsurf/mcp_config.json\n{\n  \"mcpServers\": {\n    \"data-studio\": {\n      \"command\": \"npx\",\n      \"args\": [\"-y\", \"@geek-fun/data-studio-mcp@latest\"]\n    }\n  }\n}"
    - label: OpenCode
      icon: /agent-logos/opencode-logo.png
      command: "// opencode.json (project) or ~/.config/opencode/opencode.json (global)\n{\n  \"$schema\": \"https://opencode.ai/config.json\",\n  \"mcp\": {\n    \"data-studio\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@geek-fun/data-studio-mcp@latest\"],\n      \"enabled\": true\n    }\n  }\n}"
---

SQL データベースには SqlKit で、Elasticsearch、OpenSearch、MongoDB、DynamoDB などの NoSQL データソースには DocKit で接続します。サーバーはローカルで動作し、デフォルトは読み取り専用です。

[セットアップガイド（英語）](/docs/data-studio-agent/quick-start)

## よくある質問

**どの AI コーディングエージェントで使えますか？**
標準の Model Context Protocol（MCP）を `npx -y @geek-fun/data-studio-mcp@latest` で提供しており、Claude Code、Cursor、Codex、Windsurf、OpenCode などの MCP クライアントで使えます。

**データベースの認証情報は LLM に送信されますか？**
いいえ。認証情報は DocKit と SqlKit が OS のキーチェーンに暗号化保存し、ブリッジは `127.0.0.1` でのみ動作します。エージェントに渡されるのは不透明な接続 ID だけです。

**権限管理と料金はどうなっていますか？**
標準では読み取り専用で、`DELETE`、`DROP`、`TRUNCATE` などの破壊的操作は実行前に確認を求めます。MCP パッケージは Apache 2.0 で、アプリ内 MCP ブリッジは GEEKFUN Data Studio Ultimate（月額 USD 9.90 または年額 USD 99.00、7 日間無料トライアル）に含まれます。
