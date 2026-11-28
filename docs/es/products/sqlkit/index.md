---
title: "Cliente SQL gráfico de código abierto | SqlKit"
description: "Explora tablas, ejecuta SQL y exporta resultados de MySQL, PostgreSQL, SQL Server, Oracle, SQLite y otros motores en macOS, Windows y Linux."
layout: product
showBody: true
titleTemplate: false
ogImage: https://www.geekfun.club/og/sqlkit-en.png
ogImageAlt: SqlKit
head:
  - - script
    - type: application/ld+json
    - |
      {"@context": "https://schema.org", "@type": "SoftwareApplication", "name": "SqlKit", "description": "Explora tablas, ejecuta SQL y exporta resultados de MySQL, PostgreSQL, SQL Server, Oracle, SQLite y otros motores en macOS, Windows y Linux.", "url": "https://www.geekfun.club/es/products/sqlkit/", "applicationCategory": "DeveloperApplication", "operatingSystem": "macOS, Windows, Linux", "downloadUrl": "https://www.geekfun.club/es/download#sqlkit", "screenshot": "https://www.geekfun.club/sqlkit-client-ui.png", "sameAs": "https://github.com/geek-fun/sqlkit", "offers": {"@type": "Offer", "name": "Community", "price": "0", "priceCurrency": "USD"}}
hero:
  name: SqlKit
  headline: "Cliente SQL gráfico de código abierto"
  tagline: "Explora tablas, ejecuta SQL y exporta resultados de MySQL, PostgreSQL, SQL Server, Oracle, SQLite y otros motores en macOS, Windows y Linux."
  logo: /sqlkit.png
  screenshot: /sqlkit-client-ui.png
  actions:
    - text: "Descargar"
      link: "/es/download#sqlkit"
      theme: brand
    - text: "Documentación"
      link: "/es/docs/sqlkit/"
      theme: alt
---

## Elige tu base de datos

Desde el cliente de escritorio puedes explorar esquemas y ejecutar consultas. SqlKit incluye controladores para MySQL, PostgreSQL, SQL Server y SQLite. Para Oracle usa JDBC. Antes de añadir una conexión, confirma con tu proveedor qué puerto, configuración de TLS y método de autenticación debes usar.

- [MySQL](/es/docs/sqlkit/mysql-gui-client) · [PostgreSQL](/es/docs/sqlkit/postgresql-gui-client)
- [SQL Server](/es/docs/sqlkit/sql-server-gui-client) · [Oracle Database](/es/docs/sqlkit/oracle-gui-client) · [SQLite](/es/docs/sqlkit/sqlite-gui-client)

## Ejecutar consultas y exportar resultados

La [guía de funciones de SqlKit](/es/docs/sqlkit/capabilities) muestra el editor SQL, los diagramas ER, la transferencia de datos, la IA y MCP en la aplicación.

Después de [instalar SqlKit](/es/docs/sqlkit/installation) y [añadir una conexión](/es/docs/sqlkit/connect-to-database), abre el [editor SQL](/es/docs/sqlkit/query-editor). Desde el árbol de objetos puedes abrir una tabla. Si ejecutas una consulta, puedes guardar el SQL en un archivo y exportar los resultados a CSV o JSON. Consulta la [lista de motores y controladores (en inglés)](/docs/sqlkit/supported-databases) si usas otra base de datos.

## Preguntas frecuentes

**¿Qué bases de datos admite SqlKit?**
SqlKit es compatible con 68 motores SQL y analíticos, incluidos PostgreSQL, MySQL, SQL Server, Oracle, SQLite, DuckDB, ClickHouse, Snowflake y BigQuery, mediante controladores nativos en Rust, puente JDBC bajo demanda y HTTP.

**¿SqlKit es gratuito?**
Sí. La edición Community (Apache 2.0) es gratis para siempre con conexiones ilimitadas. La suscripción GEEKFUN Data Studio Ultimate (USD 9,90/mes o USD 99,00/año, prueba gratis de 7 días) desbloquea el agente de IA con tu propio LLM, puente MCP, diagramas ER y transferencia masiva.

**¿Funciona sin conexión con modelos locales?**
Todas las operaciones de base de datos funcionan sin conexión. Para IA sin conexión, conecta Agentic Data Studio a Ollama o LM Studio; tus credenciales permanecen cifradas en el llavero del sistema.
