---
layout: dockit-landing
title: DocKit | Agentic NoSQL GUI for Desktop
description: "DocKit is a free, open-source NoSQL GUI for MongoDB, Elasticsearch, OpenSearch, DynamoDB and EasySearch. Ultimate adds an AI agent and MCP."
ogImage: https://www.geekfun.club/og/dockit-en-agentic.png
ogImageAlt: DocKit query editor, results table, and AI Assistant alongside five supported database logos

landing:
  category: "NoSQL GUI Client"
  intro: "Query MongoDB, Elasticsearch, OpenSearch, DynamoDB and EasySearch in one open-source desktop app. If a record goes missing, ask the AI agent in DocKit Ultimate to look for it across databases."
  download: "Download for {os}"
  trial: "Start free trial"
  trial7: "Try Ultimate free for 7 days"
  free: "Free & open source"
  alt:
    elasticsearch: "DocKit shows an Elasticsearch query, its JSON response and the AI assistant’s breakdown by city."
    mongodb: "DocKit’s MongoDB editor with an expanded document and its nested fields"
    dynamodb: "PartiQL queries and the matching DynamoDB items in DocKit’s results table"
    opensearch: "DocKit’s OpenSearch panel showing the catalog-live alias, index health and document counts"
    easysearch: "Saved database connections in DocKit, including EasySearch clusters"
    builder: "DynamoDB visual query builder with a partition key, filters and matching items"
    cluster: "DocKit showing Elasticsearch node memory, disk usage and index health"
    collections: "MongoDB collection sizes and document counts side by side in DocKit"
    history: "A saved Elasticsearch request and its JSON body in DocKit’s query history"
    files: "DocKit’s File panel with separate icons for .mongo, .partiql and .search files and orders.partiql selected"
  play: "Play demo"
  zoom: "Enlarge screenshot"
  close: "Close"
  studio: "Choose which connections the agent can use and which actions need your approval. Ask a question, then expand any step to see the query and its results."
  explore:
    - "Explore data"
    - "Compare November’s 14,500 paid orders across four regions. Which region had the most refunds? Where did the refund rate exceed 3%?"
  diagnose:
    - "Diagnose issues"
    - "Why can’t shoppers find TR-284? MongoDB shows 42 units in stock, but Elasticsearch shows zero."
  manage:
    - "Manage data"
    - "The agent suggests a compound index to fetch a warehouse’s open orders, newest first. Review the fields and sort order before approving it."
  bridge:
    - "MCP"
    - "Give Codex read-only access through DocKit’s MCP bridge so it can inspect the schema and query your data."
  sample: "Demos use sample data and simulated conversations."
  models: "Use your own API key for OpenAI, Anthropic or DeepSeek. To run a model locally, choose Ollama or LM Studio."
  databases: "Five databases in one desktop app"
  elasticsearch:
    - "Which documents match?"
    - "Change a filter on the left and check the JSON response on the right. DocKit completes field names from your index mapping. You can save common requests as .search files."
    - "Elasticsearch query editor"
    - "Compare with Kibana"
  mongodb:
    - "Edit nested fields"
    - "Expand a document in the results and edit a nested value in place, without opening a shell."
    - "Query MongoDB documents"
    - "Compare with MongoDB Compass"
  dynamodb:
    - "Find an item by partition key"
    - "Write a PartiQL query or pick a partition key and filters in the visual query builder. Page through the results and edit items directly in the table."
    - "Query DynamoDB tables"
    - "Compare with Dynobase"
  opensearch:
    - "Which index is live?"
    - "Run GET /_alias in the editor to see where each alias points. Here, catalog-live points to catalog-v42. The Ultimate management panel lists aliases, document counts and index health side by side."
    - "OpenSearch index management"
    - "Compare with OpenSearch Dashboards"
  easysearch:
    - "Connect to an EasySearch cluster"
    - "Save each cluster as a separate EasySearch connection. Test the endpoint with Basic authentication or an API key before opening the query editor."
    - "EasySearch setup guide"
  work: "Everyday database tools"
  editor:
    - "Editor with autocomplete"
    - "In this example, 342 orders took more than 5 days to arrive. To count them by region, type shipping_ in the ES|QL editor and select shipping_region from the suggested index fields."
  builder:
    - "Visual queries"
    - "Filter a DynamoDB table or index by key. If you leave the partition key blank, DocKit warns you before running a scan."
  cluster:
    - "Cluster health"
    - "The Elasticsearch cluster is green, but coord-2 is using 94% of its RAM. Ultimate lets you compare JVM heap, RAM and disk usage across nodes."
  collections:
    - "Collection stats"
    - "The 99 products in this MongoDB collection take up nearly twice as much space as 100 orders. In Ultimate, you can compare document counts and storage across collections."
  export:
    - "Bulk import and export"
    - "Community exports query results as CSV or JSON. For bulk transfers in Ultimate, map the fields first. DocKit then moves records between files and your database in the background."
  history:
    - "Query history"
    - "Star a query in your history to run it again when you reopen the connection."
  files:
    - "Local files"
    - "Save .search, .mongo and .partiql files alongside your code. Open requests in separate tabs to compare them."
  privacy: "What stays on your device?"
  local: "DocKit stores your requests and query history on this device. You can edit files offline and reconnect to the database when you’re ready to run a query."
  cloud: "With Ollama or LM Studio, the model runs on your device. If you use a cloud model, the provider may receive your prompt, database schema and query results."
  permissions: "Review AI permissions"
  settings: "Choose your model provider in DocKit settings."
  plans: "Community or Ultimate?"
  community: "DocKit Community connects to all five databases without a login. Write queries with autocomplete, use visual filters and export results as CSV or JSON."
  cost: "$9.90 monthly or $99 yearly"
  ultimate: "One Ultimate subscription covers DocKit and SqlKit. In DocKit you get Agentic Data Studio, the MCP bridge, cluster management and bulk imports and exports."
  pricing: "Compare plans"
  questions: "Frequently asked questions"
  final: "Download DocKit"
  install: "Installation guide"
  faq:
    - question: "What is DocKit?"
      answer: "DocKit is an open-source NoSQL desktop client for macOS, Windows and Linux. You can edit queries, inspect documents and compare results across connections."
    - question: "Is DocKit free and open source?"
      answer: "Yes. DocKit Community is free under the Apache 2.0 license. You don’t need an account to connect to a database or run a query."
    - question: "Which databases can I connect to?"
      answer: "MongoDB, DynamoDB, Elasticsearch, OpenSearch and EasySearch. For relational databases such as PostgreSQL or MySQL, use SqlKit."
      link: { text: "SqlKit", path: "/products/sqlkit/" }
    - question: "Can I use DocKit without AI?"
      answer: "Yes. You can write and run queries in Community without a subscription or an AI model."
    - question: "Can I use a local AI model with DocKit?"
      answer: "Yes. In DocKit Ultimate, select Ollama or LM Studio and enter the address of your local model server. You don’t need a cloud API key."
    - question: "Do I need Ultimate to use MCP in DocKit?"
      answer: "Yes. To use saved connections through DocKit’s MCP bridge, sign in with an Ultimate account or start the free 7-day trial. The Data Studio Agent MCP package itself is open source."
    - question: "Can the agent change my data?"
      answer: "Only if both your database account and DocKit’s AI permissions allow writes. For troubleshooting, set access to read-only. In Agentic Data Studio, use Ask mode to review proposed changes."
    - question: "Do I need a second subscription for SqlKit?"
      answer: "No. Use the same Ultimate account to sign in to DocKit and SqlKit."
---
