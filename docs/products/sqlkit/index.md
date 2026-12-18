---
layout: product
showBody: sqlkit
title: SqlKit | Open-Source Desktop SQL Client by GEEKFUN
titleTemplate: false
description: "SqlKit by GEEKFUN is an open-source SQL client for macOS, Windows and Linux. Query PostgreSQL, MySQL and SQL Server, view plans and write SQL with your own AI model."
ogImage: https://www.geekfun.club/og/sqlkit-en-agentic.png
ogImageAlt: "SqlKit desktop SQL editor, database explorer and AI assistant"
head:
  - - link
    - rel: canonical
      href: https://www.geekfun.club/products/sqlkit/
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/products/sqlkit/
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/products/sqlkit/
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/products/sqlkit/
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "SqlKit",
        "description": "SqlKit by GEEKFUN is an open-source SQL client for macOS, Windows and Linux. Query PostgreSQL, MySQL and SQL Server, view plans and write SQL with your own AI model.",
        "url": "https://www.geekfun.club/products/sqlkit/",
        "applicationCategory": "DeveloperApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": {
          "@type": "Offer",
          "name": "Community",
          "price": "0",
          "priceCurrency": "USD",
          "url": "https://www.geekfun.club/pricing"
        },
        "featureList": [
          "SQL editor with schema-aware autocomplete",
          "Visual query plans",
          "Table filters and export",
          "AI Assistant and Agentic Data Studio (Ultimate)",
          "MCP Bridge, SSH tunnels and ER diagrams (Ultimate)"
        ],
        "screenshot": "https://www.geekfun.club/sqlkit-client-ui.webp",
        "downloadUrl": "https://www.geekfun.club/download#sqlkit",
        "author": {
          "@type": "Organization",
          "name": "GEEKFUN",
          "url": "https://www.geekfun.club"
        },
        "license": "https://github.com/geek-fun/sqlkit/blob/master/LICENSE",
        "sameAs": [
          "https://github.com/geek-fun/sqlkit",
          "https://www.geekfun.club/products/sqlkit/"
        ]
      }

hero:
  name: SqlKit
  headline: "Open-source SQL database GUI"
  tagline: "One desktop app for all your SQL databases. Query PostgreSQL, MySQL and SQL Server on macOS, Windows or Linux."
  logo: /sqlkit-icon.webp
  screenshot: /sqlkit-client-ui.webp
  screenshotSize: [2944, 1952]
  screenshotAlt: "MySQL, PostgreSQL, ClickHouse and SQL Server open in separate SqlKit tabs. The AI Assistant helps write a query for late deliveries in the PostgreSQL tab."
  actions:
    - { installer: sqlkit }
    - { text: "Unlock Ultimate", link: "https://console.geekfun.club/subscribe?intent=trial", theme: "alt", external: true }

platforms:
  title: "Supported operating systems"
  items:
    - { name: macOS, logo: /platform/platform-macos.svg }
    - { name: Windows, logo: /platform/platform-windows.svg }
    - { name: Linux, logo: /platform/platform-linux.svg }

cta:
  title: "Try SqlKit with your own database"
  body: "Download SqlKit Community for free. The seven-day Ultimate trial includes Agentic Data Studio."
  actions:
    - { installer: sqlkit }
    - { text: "Unlock Ultimate", link: "https://console.geekfun.club/subscribe?intent=trial", theme: "alt", external: true }

landing:
  zoom: "Enlarge screenshot"
  close: "Close"
  prompt: "“Which warehouse had the most late deliveries in November?”"
  example: "Data Studio queried the shipping database in read-only mode. Of the 225 late deliveries from Oakland, Northline handled 154 (68.4%)."
  studioLearn: "How the AI SQL client works"
  sample: "The screenshots use sample data and simulated conversations."
  featuresGuide: "SqlKit feature guide"
  modules:
    studio:
      title: "Agentic Data Studio"
      summary: "Query and update data in plain language. Save your team’s definition of a late delivery with the connection, then ask which carrier had the most delays."
      alt: "Data Studio lists shipment counts, late deliveries and late delivery rates for each carrier in Oakland."
      link: "Connect your model"
      features:
        chat: "Chat with your database"
        context: "Understands your business rules"
        models: "Cloud or local models"
        approval: "Approve changes before execution"
    connections:
      title: "Connection manager"
      summary: "Switch between orders in MySQL and shipments in PostgreSQL without losing your queries or results. With Ultimate, edit one SSH profile to update the jump host for every connection that uses it."
      alt: "SqlKit shows 12 saved connections, three SSH profiles and four active sessions for MySQL, PostgreSQL, ClickHouse and SQL Server."
      link: "Add a connection"
      features:
        sources: "Multiple connections"
        sshProfiles: "Manage SSH tunnel profiles"
        search: "Search by name, host or type"
        views: "Grid and list views"
        test: "Test a connection"
        sessions: "Active sessions"
    editor:
      title: "SQL editor with schema-aware autocomplete"
      summary: "SqlKit suggests table and column names from the connected database as you type. Run just the selected SQL or look up a previous query in your history."
      alt: "SQL editor with the shipment query and results ranked by late delivery rate."
      link: "SQL editor guide"
      features:
        complete: "Table and column suggestions"
        syntax: "Syntax highlighting"
        tabs: "Connection tabs"
        format: "SQL formatting"
        run: "Run selected SQL"
        saved: "Favorites and history"
    plan:
      title: "Visual query plans"
      summary: "Press F6 to see how PostgreSQL plans to run your query. In this example, the final sort has the highest estimated cost."
      alt: "PostgreSQL execution plan with a bitmap index scan, hash joins and a final sort."
      link: "Read an execution plan"
      features:
        tree: "Operator tree"
        cost: "Highest estimated cost"
        summary: "Plan summary"
        raw: "Raw engine output"
    grid:
      title: "Table browser and row editor"
      summary: "Filter the shipments table to see Northline’s 154 late deliveries from Oakland. In Ultimate, the AI Assistant can write the WHERE clause for you."
      alt: "Shipment dates, delivery deadlines and actual delivery dates beside the AI Assistant’s suggested filter for late Northline deliveries."
      link: "Browse and filter tables"
      features:
        search: "Table search"
        filter: "Column and SQL filters"
        sort: "Multi-column sort"
        edit: "Edit and duplicate rows"
        json: "JSON viewer"
        export: "Export query results"
    diagram:
      title: "Interactive ER diagrams"
      summary: "Before writing a JOIN, follow the foreign keys from shipments to orders, warehouses and carriers."
      alt: "ER diagram of eight tables in the commerce database."
      link: "Read an ER diagram"
      features:
        relations: "Foreign key links"
        related: "Highlight related tables"
        arrange: "Drag to rearrange"
        open: "Double-click to open a table"
    ssh:
      title: "SSH tunnels"
      summary: "Save your jump host settings in one SSH profile and reuse it across database connections."
      alt: "SSH profile for the West Coast bastion with SSH Agent selected."
      link: "Set up a bastion host"
      features:
        hops: "Multiple hops"
        auth: "Key, agent or password"
        alias: "SSH host aliases"
        proxy: "HTTP CONNECT proxy"
    mcp:
      title: "MCP for coding agents"
      summary: "Connect Codex, Claude Code, Cursor or another MCP client to SqlKit. Choose which connections agents can use to inspect schemas and run read-only queries. Your database password stays on your computer."
      alt: "MCP Bridge settings with the Codex command and read-only access selected."
      link: "Set up MCP"
      features:
        agents: "Multiple coding agents"
        setup: "Setup commands"
        inspect: "Schema inspection"
        read: "Read-only queries"
        policy: "Per-connection access"
        clients: "Connected clients"
  extras:
    title: "More SQL tools"
    jdbc:
      title: "JDBC drivers"
      body: "SqlKit can download the Java runtime and JDBC driver a connection needs."
    tls:
      title: "TLS certificates"
      body: "Verify the server with your own CA and use a client certificate."
    ddl:
      title: "DDL viewer"
      body: "Copy the CREATE statement for a table or view."
    create:
      title: "Visual table designer"
      body: "Choose columns, keys and default values. Preview the SQL before you create the table."
    keyboard:
      title: "Keyboard shortcuts"
      body: "Press ⌘ + Enter or Ctrl + Enter to run the statement under the cursor."
    themes:
      title: "Light and dark themes"
      body: "Follow the system theme or pick one for SqlKit."
    local:
      title: "Local files"
      body: "Open a SQLite database and save SQL scripts on your computer."
    transfer:
      title: "Bulk import and export"
      body: "Map columns and test your import before loading a CSV, JSONL, SQL or Excel file."
    assistant:
      title: "AI Assistant"
      body: "The assistant in the editor sidebar can write SQL for your schema or help you troubleshoot a query error."
  databases:
    title: "Supported databases"
    guide: "Database and driver guide"
  install: "Install SqlKit"
  query: "Run your first query"
  compare:
    title: "A lighter alternative to DBeaver"
    body: "On our M5 Mac, SqlKit opened its first window in 0.35 seconds, compared with 2.76 seconds for DBeaver Community. If you rely on custom JDBC drivers or saved transfer tasks, test them in SqlKit before switching."
    download: "DMG size"
    window: "First window"
    memory: "Idle memory"
    note: "Launch times are medians of five runs per app with no database connected. Download sizes are for SqlKit’s universal DMG and DBeaver’s Apple silicon DMG."
    guide: "See the full comparison and how we tested"
  questions: "Frequently asked questions"
  docs: "SqlKit documentation"
  faq:
    - question: "What’s free in SqlKit Community?"
      answer: "You can save as many connections as you need, edit SQL, inspect query plans and export results to CSV or JSON. GEEKFUN publishes SqlKit Community as open source under Apache 2.0."
    - question: "What does Ultimate include?"
      answer: "One subscription covers SqlKit and DocKit. In SqlKit, you get the AI Assistant, Agentic Data Studio, MCP, SSH tunnels, ER diagrams and bulk transfers. You can try Ultimate free for seven days."
      link: ["Compare plans","/pricing"]
    - question: "Can I use MySQL and SQL Server on Linux without Java?"
      answer: "Yes. SqlKit ships with MySQL, SQL Server and PostgreSQL drivers for Linux, macOS and Windows. If another database needs JDBC, SqlKit can download the Java runtime and driver for you."
      link: ["Connect a database","connect-to-database"]
    - question: "Can I use Ollama or LM Studio offline?"
      answer: "Yes. Download the model and any drivers you need before going offline. Start the local model server, select it in SqlKit Ultimate and open a local database such as SQLite. Remote databases still need a network connection."
      link: ["Set up a local model","agentic-datastudio"]
    - question: "How do I give Codex or Claude Code read-only access?"
      answer: "In SqlKit Ultimate, set the default AI permissions to “No access” and choose “Read-only” for the connection you want to share. Register the MCP Bridge in your coding agent so it can use the saved connection without seeing the password."
      link: ["Configure the MCP Bridge","mcp-bridge"]
    - question: "What data can my AI provider see?"
      answer: "Your provider may receive your prompts, schema details and query results. Database credentials stay on your computer. You choose which connections the agent can use and what it can do on each one."
      link: ["Review AI permissions","ai-permissions"]
    - question: "Which app should I use for MongoDB or DynamoDB?"
      answer: "DocKit is our NoSQL client. Its free Community edition supports MongoDB, DynamoDB, Elasticsearch, OpenSearch and EasySearch."
      link: ["Explore DocKit","/products/dockit/"]
---
