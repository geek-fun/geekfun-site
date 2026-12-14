---
title: "Data Studio Agent | Servidor MCP para bancos de dados"
description: "Data Studio Agent é um servidor MCP de código aberto para consultar bancos de dados com Claude Code, Cursor e outros agentes de programação. Os agentes podem inspecionar o esquema, executar consultas e explicar o que fizeram."
layout: product
showBody: true
titleTemplate: false
head:
  - - script
    - type: application/ld+json
    - |
      {"@context": "https://schema.org", "@type": "SoftwareApplication", "name": "Data Studio Agent", "alternateName": ["data-studio-mcp", "Data Studio MCP Server"], "description": "Data Studio Agent é um servidor MCP de código aberto para consultar bancos de dados com Claude Code, Cursor e outros agentes de programação.", "url": "https://www.geekfun.club/pt-BR/products/data-studio-agent/", "inLanguage": "pt-BR", "applicationCategory": "DeveloperApplication", "operatingSystem": "macOS, Windows, Linux", "offers": {"@type": "Offer", "name": "Community", "price": "0", "priceCurrency": "USD", "url": "https://www.geekfun.club/pt-BR/pricing"}, "downloadUrl": "https://www.npmjs.com/package/@geek-fun/data-studio-mcp", "author": {"@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club"}, "license": "https://github.com/geek-fun/data-studio-agent/blob/master/LICENSE", "sameAs": ["https://github.com/geek-fun/data-studio-agent", "https://www.npmjs.com/package/@geek-fun/data-studio-mcp"]}
hero:
  name: Data Studio Agent
  headline: "Servidor MCP para bancos de dados"
  tagline: "Data Studio Agent é um servidor MCP de código aberto para consultar bancos de dados com Claude Code, Cursor e outros agentes de programação. Os agentes podem inspecionar o esquema, executar consultas e explicar o que fizeram."
  actions:
    - text: "Ver opções de instalação"
      link: /pt-BR/download#developer-tools
      theme: brand
install:
  title: "Instalação"
  note: "Instale e inicie o DocKit e/ou o SqlKit, configure uma conexão e ative a assinatura GEEKFUN Data Studio Ultimate. O servidor detecta automaticamente os aplicativos em execução."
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

Use o SqlKit para conectar bancos SQL e o DocKit para conectar fontes NoSQL, como Elasticsearch, OpenSearch, MongoDB e DynamoDB. O servidor funciona localmente e oferece acesso de leitura por padrão.

[Guia de configuração em inglês](/docs/data-studio-agent/quick-start)

## Perguntas frequentes

**Quais agentes de programação funcionam com o Data Studio Agent?**
O servidor usa o padrão Model Context Protocol (MCP) via `npx -y @geek-fun/data-studio-mcp@latest` e funciona com Claude Code, Cursor, Codex, Windsurf, OpenCode e outros clientes MCP.

**As credenciais do banco de dados são enviadas ao LLM?**
Não. DocKit e SqlKit guardam as senhas no chaveiro do sistema, a ponte escuta apenas em `127.0.0.1` e o agente recebe apenas IDs opacos de conexão.

**Como funcionam as permissões e os planos?**
O modo padrão é somente leitura, e operações destrutivas (`DELETE`, `DROP`, `TRUNCATE`) aguardam sua confirmação. O pacote MCP tem licença Apache 2.0, e a ponte integrada nos apps usa a assinatura GEEKFUN Data Studio Ultimate (USD 9,90/mês ou USD 99,00/ano, com teste grátis de 7 dias).
