---
title: "Cliente SQL de código aberto com interface gráfica | SqlKit"
description: "Explore tabelas, rode SQL e exporte resultados de MySQL, PostgreSQL, SQL Server, Oracle, SQLite e outros bancos no macOS, Windows e Linux."
layout: product
showBody: true
titleTemplate: false
ogImage: https://www.geekfun.club/og/sqlkit-en.png
ogImageAlt: SqlKit
head:
  - - script
    - type: application/ld+json
    - |
      {"@context": "https://schema.org", "@type": "SoftwareApplication", "name": "SqlKit", "description": "Explore tabelas, rode SQL e exporte resultados de MySQL, PostgreSQL, SQL Server, Oracle, SQLite e outros bancos no macOS, Windows e Linux.", "url": "https://www.geekfun.club/pt-BR/products/sqlkit/", "applicationCategory": "DeveloperApplication", "operatingSystem": "macOS, Windows, Linux", "downloadUrl": "https://www.geekfun.club/pt-BR/download#sqlkit", "screenshot": "https://www.geekfun.club/sqlkit-client-ui.png", "sameAs": "https://github.com/geek-fun/sqlkit", "offers": {"@type": "Offer", "name": "Community", "price": "0", "priceCurrency": "USD"}}
hero:
  name: SqlKit
  headline: "Cliente SQL de código aberto com interface gráfica"
  tagline: "Explore tabelas, rode SQL e exporte resultados de MySQL, PostgreSQL, SQL Server, Oracle, SQLite e outros bancos no macOS, Windows e Linux."
  logo: /sqlkit-icon.webp
  screenshot: /sqlkit-client-ui.webp
  actions:
    - text: "Baixar"
      link: "/pt-BR/download#sqlkit"
      theme: brand
    - text: "Documentação"
      link: "/pt-BR/docs/sqlkit/"
      theme: alt
---

## Conecte o banco que você usa

MySQL, PostgreSQL, SQL Server e SQLite têm drivers integrados no SqlKit. O Oracle usa JDBC. Consulte os guias de [MySQL](/pt-BR/docs/sqlkit/mysql-gui-client), [PostgreSQL](/pt-BR/docs/sqlkit/postgresql-gui-client), [SQL Server](/pt-BR/docs/sqlkit/sql-server-gui-client), [Oracle Database](/pt-BR/docs/sqlkit/oracle-gui-client) e [SQLite](/pt-BR/docs/sqlkit/sqlite-gui-client) para encontrar os campos de conexão e uma consulta de teste.

## Executar consultas e exportar resultados

O [guia de recursos do SqlKit](/pt-BR/docs/sqlkit/capabilities) mostra como usar o editor SQL, diagramas ER, transferência de dados, IA e MCP.

Depois de [instalar o SqlKit](/pt-BR/docs/sqlkit/installation) e [adicionar uma conexão](/pt-BR/docs/sqlkit/connect-to-database), abra o [editor SQL](/pt-BR/docs/sqlkit/query-editor). Ali você pode abrir tabelas, salvar consultas em arquivos SQL e exportar os resultados para CSV ou JSON. Se você usa outro banco, confira a [lista de bancos e drivers (em inglês)](/docs/sqlkit/supported-databases).

## Perguntas frequentes

**Quais bancos de dados o SqlKit suporta?**
O SqlKit funciona com 68 perfis de conexão, incluindo PostgreSQL, MySQL, SQL Server, Oracle, SQLite, DuckDB, ClickHouse, Snowflake e BigQuery, usando drivers nativos em Rust, ponte JDBC sob demanda e HTTP.

**O SqlKit é gratuito?**
Sim. A edição Community (Apache 2.0) é gratuita para sempre, sem limite de conexões. A assinatura GEEKFUN Data Studio Ultimate (USD 9,90/mês ou USD 99,00/ano, com teste grátis de 7 dias) adiciona IA com seu próprio LLM, ponte MCP, diagramas ER e transferência em lote.

**O SqlKit funciona offline com modelos locais?**
Todas as operações de banco rodam offline. Para usar IA offline, conecte o Agentic Data Studio ao Ollama ou ao LM Studio. Suas credenciais continuam no chaveiro do sistema operacional.
