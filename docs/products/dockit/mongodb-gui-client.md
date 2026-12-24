---
title: "MongoDB GUI Client | DocKit"
description: "Use DocKit on macOS, Windows or Linux to query MongoDB Atlas or a local server. Switch from table rows to a document tree without rerunning the query."
layout: dockit-client
database: MongoDB
preview: "DocKit shows a MongoDB query next to its document tree. The AI assistant on the right requires Ultimate."
head:
  - - link
    - rel: canonical
      href: https://www.geekfun.club/products/dockit/mongodb-gui-client
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/products/dockit/mongodb-gui-client
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/products/dockit/mongodb-gui-client
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/products/dockit/mongodb-gui-client
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "DocKit",
        "description": "Use DocKit on macOS, Windows or Linux to query MongoDB Atlas or a local server. Switch from table rows to a document tree without rerunning the query.",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/download#dockit",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

## Find a MongoDB order by postal code {#features}

One of the sample orders shipped in two parcels. The order document tells you which warehouse sent each one.

On a test server, import `orders.json` from the [sample data](/examples/mongodb-compass-orders.zip) into an empty `fulfillment_lab.orders` collection. Select `fulfillment_lab` in the [MongoDB query editor](/docs/dockit/mongodb-workspace) and use the nested `destination.postcode` field to find paid orders. Keep the quotes around `"02205"` to preserve the leading zero.

```javascript
db.orders.find({
  state: "paid",
  "destination.postcode": "02205"
}).limit(20)
```

Press **Ctrl + Enter** on Windows or Linux, or **⌘ + Enter** on Mac. Only one of the 2,400 sample orders matches. Select `ORD-10106` in **Table**, switch to **Tree** and expand `shipments`. One parcel shipped from SEA and the other from PDX. Open **JSON** to see the full document.

To find paid orders with a missing postal code in your own collection, replace `"02205"` with `{ $exists: false }`. A field set to `null` or an empty string still exists.

[![The MongoDB query for 02205 returns ORD-10106. DocKit’s tree shows parcels from SEA and PDX.](/dockit/mongodb-postcode.webp)](/dockit/mongodb-postcode.webp)

### Manage collections and indexes

Open **Manage** in [Ultimate](/pricing) to inspect indexes, document counts and storage by collection. Check the selected database before creating, renaming or dropping a collection. Your MongoDB account needs the corresponding permissions.

[![DocKit collection list with document counts, indexes and storage usage](/dockit-mongodb-manage.webp)](/dockit-mongodb-manage.webp)

### Import a CSV file into MongoDB

A postal code like `02139` loses its leading zero if it becomes a number. Check the field mappings in the Ultimate [Import & Export wizard](/docs/dockit/import-export#mongodb-support). Load a few rows into a test collection and confirm the postal codes are strings before importing the full file. The wizard also supports JSON and JSONL.

[![Mapping MongoDB fields in the import and export wizard](/dockit-mongodb-import-export.webp)](/dockit-mongodb-import-export.webp)

### Reuse a query

Save the statement in a local file or reopen it from [Query History](/docs/dockit/query-history). To check the rest of the batch, ask [Agentic Data Studio](/docs/dockit/agentic-datastudio) in Ultimate to draft an aggregation.

> Which paid orders shipped from more than one warehouse? Count distinct warehouses per order and show the order IDs. Show me the pipeline before running it.

A single warehouse can ship two parcels, so check that the pipeline counts distinct warehouse codes. Before you send the prompt, review [connection permissions](/docs/dockit/ai-permissions). Your model provider may receive schema information and results from tools.

## DocKit vs MongoDB Compass {#comparison}

If the storefront shows only one parcel for `ORD-10106`, open Elasticsearch in another DocKit tab and [compare the indexed copy](/products/dockit/dockit-vs-mongodb-compass#cross-database).

| Task | DocKit | MongoDB Compass |
| --- | --- | --- |
| Find documents | Write a `find` statement and inspect the results beside the editor. | Enter a filter in the Documents tab. |
| Build an aggregation | Write and save the pipeline in the editor. | Build a pipeline [stage by stage](https://www.mongodb.com/docs/compass/aggregation-pipeline-builder/). |
| Use natural language | Connect a model to the AI assistant in Ultimate. | Enable [natural language queries](https://www.mongodb.com/docs/compass/query-with-natural-language/prompt-natural-language-query/) in Compass. |
| Check a search index | Switch to Elasticsearch or OpenSearch in the same app. | Use Compass for MongoDB and a separate client for the search cluster. |

[Compare the two clients on the same collection](/products/dockit/dockit-vs-mongodb-compass)

## Connect to MongoDB Atlas or a local server {#getting-started}

[Download DocKit](/download#dockit). Choose EXE or MSI for Windows x64, the universal DMG for Mac, or DEB, RPM or AppImage for Linux x86-64. Open **New Connection** and choose **MongoDB**.

- For Atlas, choose **URI Auth** and paste the `mongodb+srv://` connection string from Atlas. Use a database user’s credentials and check the project’s [IP access list](https://www.mongodb.com/docs/atlas/connect-to-database-deployment/).
- For a local MongoDB server, try the default address `127.0.0.1:27017`. If you use a password, choose **SCRAM** and check the authentication database. Use **No Auth** only on a local development server with authentication disabled.

Test and save the connection, then open a collection. See the [connection guide](/docs/dockit/connect-to-server#connect-to-mongodb) for TLS and replica set settings.

<video controls playsinline preload="none" width="1382" height="864" poster="/dockit-mongodb-connection-demo.webp" src="/dockit-mongodb-connection-demo.mp4" aria-label="Create a MongoDB connection in DocKit"></video>

[Watch the MongoDB walkthrough on YouTube](https://www.youtube.com/watch?v=FkKRNhFB0fk)

## FAQ

### When do I need Ultimate for MongoDB?

Community covers Atlas connections, document queries and exports of the current results. Use [Ultimate](/pricing) to manage collections, transfer data in bulk or let Codex or Claude Code query selected connections through the [local MCP bridge](/docs/dockit/mcp-bridge).

### Why can I sign in to Atlas but not connect to my cluster?

Your Atlas sign-in gives you access to the web console. A database connection uses a separate database user. Check its read permissions, the cluster address and the project’s IP access list.

### Can I replace Robo 3T or Studio 3T?

Try the queries and document edits you use every day in DocKit. If you rely on a visual pipeline builder or a data modeler, test those workflows separately before switching.

### What works offline?

You can still open saved files, browse your query history and query a local MongoDB server while it’s running. Atlas and remote model providers require a network connection.
