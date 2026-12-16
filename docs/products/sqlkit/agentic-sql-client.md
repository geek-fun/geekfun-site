---
title: "AI SQL Client for Desktop | SqlKit"
description: "Draft SQL with your own model, review the generated query and inspect results in SqlKit. Configure connection permissions before enabling AI tools."
sidebar: false
head:
  - - meta
    - name: keywords
      content: AI SQL client, agentic SQL client, natural language to SQL, AI query generator, SQL desktop client, AI database client, open source SQL client, SQL AI assistant, PostgreSQL AI client, MySQL AI client, SQLite AI client, DuckDB AI client
  - - link
    - rel: canonical
      href: https://www.geekfun.club/products/sqlkit/agentic-sql-client
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/products/sqlkit/agentic-sql-client
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/products/sqlkit/agentic-sql-client
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/products/sqlkit/agentic-sql-client
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "SqlKit",
        "alternateName": "Agentic SQL GUI Client",
        "description": "SqlKit Community includes SQL editing and result export. Ultimate adds AI query assistance and the MCP Bridge.",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/download",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/sqlkit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/sqlkit"]
      }
---

# SqlKit desktop SQL client with Agentic Data Studio {#sqlkit-—-agentic-sql-gui-client-for-all-your-sql-databases}

SqlKit is a desktop SQL client for macOS, Windows and Linux. Community includes the SQL editor, schema browser and result export for free. With [Ultimate or its trial](/pricing), you can connect a model to Agentic Data Studio to draft SQL from a schema, explain plans and investigate errors.

<div style="display:flex;gap:12px;margin:1.5rem 0">
  <a href="/download#sqlkit" style="padding:10px 20px;background:var(--gf-c-btn-fill,var(--vp-c-brand-1));color:var(--gf-c-text-on-brand,#241505);border-radius:6px;font-weight:600;text-decoration:none">Download SqlKit</a>
  <a href="https://github.com/geek-fun/sqlkit" style="padding:10px 20px;border:1px solid var(--vp-c-border);border-radius:6px;font-weight:600;text-decoration:none" target="_blank" rel="noopener">View on GitHub</a>
</div>

## Try a read-only query first {#ai-powered-client-vs-traditional-sql-tools}

1. Use a read-only database account on a test database. Set the connection's [AI permissions](/docs/sqlkit/ai-permissions#connection-permissions) to **Read**. Attach only that connection.
2. In **Data Studio**, choose a configured model. Ask for a draft so you can check the columns and filters before running it.
3. Try this request and check how the model handles order status and currency units.

> Inspect the orders schema. Count paid orders and sum the amount in cents by sales channel. Exclude refunds and cancellations. Show me the SQL first and ask if a column is missing.

Use the [five sample orders](/blog/dbeaver-alternative) to check the arithmetic by hand. Only three orders qualify. The two channels should total 1,300 cents and 1,200 cents respectively.

## Key features

### Agentic Data Studio

Choose the data sources available to the current conversation in Data Studio. When you're editing a statement in Queries, open the sidebar to ask about a filter using the active connection, schema and SQL in the editor.

![SqlKit Agentic Data Studio](/sqlkit-data-studio-ui.webp)

### Natural language to SQL

Specify the date range, time zone and grouping rules. Check that a join doesn't count the same order twice, particularly when one order has several line items.

### SQL optimization and execution plan visualization

On supported databases, compare the original and revised plans with [EXPLAIN](/docs/sqlkit/query-editor#explain-plans). Review the statement before using `EXPLAIN ANALYZE`, which actually runs it.

### Diagnose a SQL error {#automatic-error-fixing}

For a missing column, ask the assistant to compare the identifier and alias against the current schema. Check the active connection before applying a suggestion from a different database.

### Bring your own AI provider

In [model settings](/docs/sqlkit/agentic-datastudio#configure-a-provider), choose a cloud provider or a local Ollama or LM Studio endpoint. Check which data you're allowed to share before connecting a cloud model.

### Monaco-powered SQL editor

The editor is Monaco — same engine VS Code uses. Syntax highlighting for every dialect, autocomplete from live schema metadata, multiple tabs, configurable formatting with `Shift+Alt+F`.

![SqlKit SQL editor](/sqlkit-sql-editor-ui.webp)

Run selected SQL or the statement at the cursor with `⌘ + Enter` or `Ctrl + Enter`. Use **Explain** for an execution plan on supported engines. See the [SQL editor shortcuts](/docs/sqlkit/keyboard-shortcuts).

### Multi-database support

| Strategy | Databases |
|---|---|
| **Native** (Rust) | PostgreSQL, MySQL, SQL Server, SQLite |
| **PG-wire compat** | CockroachDB, Redshift, YugabyteDB, TimescaleDB, QuestDB |
| **MySQL-wire compat** | MariaDB, TiDB, OceanBase, StarRocks, Databend |
| **JDBC bridge** | Oracle, DuckDB, Firebird, Snowflake, DB2, H2, BigQuery, Databricks, Hive, Teradata, Vertica, Exasol |
| **HTTP bridge** | ClickHouse, Trino, Presto |

### Data browsing & visual tools

Tree view of databases, schemas, tables, and columns. Virtual-scrolled data grid with sort, filter, inline editing, and row-level search. DDL viewer, object search, and ER diagrams — everything to explore your database structure without writing queries.

### ER diagram visualization

In Ultimate, open an ER diagram to trace foreign keys between tables. Pan or zoom to inspect connected tables and indexes.

![SqlKit ER diagram](/sqlkit-er-diagram-ui.webp)

## Which edition do I need? {#comparison}

| Task | Edition |
| --- | --- |
| Write SQL, inspect schemas and export query results | Community |
| Use the AI sidebar, Agentic Data Studio or the MCP Bridge | Ultimate, with your own model or external coding client |
| Use SSH tunnels, ER diagrams or bulk transfer | Ultimate |

For local files, try the [same SQLite example in SqlKit and DBeaver Community](/blog/dbeaver-alternative) before switching.

## Version compatibility

See [supported databases and drivers](/docs/sqlkit/supported-databases) to find out how to connect and what you need to set up. After connecting, what you can do depends on the engine and your database account’s permissions.

## Quick start

1. [Install SqlKit](/docs/sqlkit/installation).
2. [Connect to a database](/docs/sqlkit/connect-to-database).
3. [Configure a model and attach the connection in Agentic Data Studio](/docs/sqlkit/agentic-datastudio). You can also [write SQL in the editor](/docs/sqlkit/query-editor).

Questions: email [support@geekfun.club](mailto:support@geekfun.club).

## FAQ

**Is SqlKit's AI agent free?**
The AI sidebar, Agentic Data Studio and MCP Bridge require Ultimate or an active trial. A cloud model provider may bill you separately.

**Does SqlKit work offline?**
You can open a local SQLite file offline. Prepare any JDBC runtime and drivers in advance. Remote databases and model endpoints must be reachable.

**Is my data sent to the AI provider?**
Your model can receive prompts, SQL, schema metadata and query results returned by tools. SqlKit keeps saved database passwords, SSH keys and TLS private keys out of the model. Read-only access still allows data to be read, so limit which tables and columns the database account can access.

**Can I use my own Ollama model?**
Yes. Set the Ollama endpoint and select an installed model in Settings. Check support for tool calling before asking it to use database tools.


---

→ **[SqlKit full feature overview](/products/sqlkit/)** · [PostgreSQL GUI](/docs/sqlkit/postgresql-gui-client) · [AI SQL query guide](/docs/sqlkit/agentic-datastudio)
