---
title: "Cliente SQL gráfico de código abierto | SqlKit"
description: "SqlKit de GEEKFUN es un cliente SQL de código abierto para macOS, Windows y Linux. Consulta PostgreSQL, MySQL y SQL Server y escribe SQL con tu propio modelo de IA."
layout: product
showBody: sqlkit
titleTemplate: false
ogImage: https://www.geekfun.club/og/sqlkit-en-agentic.png
ogImageAlt: "Editor SQL y asistente de SqlKit"
head:
  - - script
    - type: application/ld+json
    - |
      {"@context": "https://schema.org", "@type": "SoftwareApplication", "name": "SqlKit", "author": {"@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club"}, "description": "SqlKit de GEEKFUN es un cliente SQL de código abierto para macOS, Windows y Linux. Consulta PostgreSQL, MySQL y SQL Server y escribe SQL con tu propio modelo de IA.", "url": "https://www.geekfun.club/es/products/sqlkit/", "applicationCategory": "DeveloperApplication", "operatingSystem": "macOS, Windows, Linux", "downloadUrl": "https://www.geekfun.club/es/download#sqlkit", "screenshot": "https://www.geekfun.club/sqlkit-client-ui.webp", "sameAs": "https://github.com/geek-fun/sqlkit", "offers": {"@type": "Offer", "name": "Community", "price": "0", "priceCurrency": "USD"}}
hero:
  name: SqlKit
  headline: "Cliente SQL gráfico de código abierto"
  tagline: "Una sola aplicación de escritorio para todas tus bases de datos SQL. Con SqlKit de GEEKFUN puedes consultar PostgreSQL, MySQL y SQL Server en macOS, Windows y Linux."
  logo: /sqlkit-icon.webp
  screenshot: /sqlkit-client-ui.webp
  screenshotSize: [2944, 1952]
  screenshotAlt: "SqlKit con MySQL, PostgreSQL, ClickHouse y SQL Server en pestañas distintas. En la de PostgreSQL, el asistente de IA ayuda a escribir una consulta sobre retrasos en las entregas."
  actions:
    - { installer: sqlkit }
    - { text: "Activar Ultimate", link: "https://console.geekfun.club/subscribe?intent=trial", theme: "alt", external: true }

platforms:
  title: "Sistemas operativos compatibles"
  items:
    - { name: macOS, logo: /platform/platform-macos.svg }
    - { name: Windows, logo: /platform/platform-windows.svg }
    - { name: Linux, logo: /platform/platform-linux.svg }

cta:
  title: "Prueba SqlKit con tu base de datos"
  body: "Descarga SqlKit Community gratis. La prueba gratuita de Ultimate incluye siete días de acceso a Agentic Data Studio."
  actions:
    - { installer: sqlkit }
    - { text: "Activar Ultimate", link: "https://console.geekfun.club/subscribe?intent=trial", theme: "alt", external: true }

landing:
  anchors:
    work: "ejecutar-consultas-y-exportar-resultados"
    databases: "elige-tu-base-de-datos"
    faq: "preguntas-frecuentes"
  zoom: "Ampliar captura"
  close: "Cerrar"
  prompt: "«¿Qué almacén registró más entregas tardías en noviembre?»"
  example: "Data Studio consultó la base de datos de envíos en modo de solo lectura. De las 225 entregas con retraso que salieron de Oakland, Northline se encargó de 154 (el 68,4 %)."
  studioLearn: "SQL con IA (inglés)"
  sample: "Las capturas muestran datos de ejemplo y conversaciones simuladas."
  featuresGuide: "Guía de funciones de SqlKit"
  modules:
    studio:
      title: "Agentic Data Studio"
      summary: "Consulta y modifica datos en lenguaje natural. Guarda en la conexión el criterio que usa tu equipo para definir un retraso y pregunta qué transportista tuvo más entregas fuera de plazo."
      alt: "Desglose de las entregas tardías por transportista en Oakland."
      link: "Configurar tu modelo"
      features:
        chat: "Chatea con tu base de datos"
        context: "Reglas de tu negocio"
        models: "Modelos locales o en la nube"
        approval: "Aprobar cambios antes de ejecutarlos"
    connections:
      title: "Gestor de conexiones"
      summary: "Pasa de los pedidos en MySQL a los envíos en PostgreSQL sin perder las consultas ni los resultados. En Ultimate, basta con cambiar el servidor de salto en un perfil SSH para actualizar todas las conexiones que lo usan."
      alt: "SqlKit muestra 12 conexiones guardadas, tres perfiles SSH y cuatro sesiones activas en MySQL, PostgreSQL, ClickHouse y SQL Server."
      link: "Añadir una conexión"
      features:
        sources: "Varias conexiones"
        sshProfiles: "Gestionar perfiles de túneles SSH"
        search: "Buscar por nombre, host o motor"
        views: "Cuadrícula y lista"
        test: "Probar la conexión"
        sessions: "Sesiones activas"
    editor:
      title: "Editor SQL con autocompletado según el esquema"
      summary: "Al escribir, SqlKit sugiere nombres de tablas y columnas de la base de datos activa. Puedes ejecutar solo el SQL seleccionado o recuperar una consulta del historial."
      alt: "Consulta SQL y resultados por porcentaje de retrasos."
      link: "Usar el editor SQL"
      features:
        complete: "Tablas y columnas sugeridas"
        syntax: "Resaltado de sintaxis"
        tabs: "Pestañas por conexión"
        format: "Formato SQL"
        run: "Ejecutar la selección"
        saved: "Favoritos e historial"
    plan:
      title: "Planes de ejecución visuales"
      summary: "Pulsa F6 para ver el plan de ejecución de PostgreSQL. SqlKit señala el paso con mayor coste estimado, que en esta consulta es la ordenación final."
      alt: "Árbol del plan de ejecución en PostgreSQL."
      link: "Consultar los planes"
      features:
        tree: "Árbol de operadores"
        cost: "Paso más costoso"
        summary: "Resumen del plan"
        raw: "Salida original"
    grid:
      title: "Explorador y editor de tablas"
      summary: "En la tabla de envíos puedes filtrar las 154 entregas de Northline que salieron de Oakland y llegaron tarde. En Ultimate, el asistente de IA puede escribir la cláusula WHERE por ti."
      alt: "Fechas de envío y entrega junto al filtro SQL que propone el asistente de IA."
      link: "Filtrar filas"
      features:
        search: "Búsqueda en la tabla"
        filter: "Filtros por columna o SQL"
        sort: "Orden por varias columnas"
        edit: "Editar y duplicar filas"
        json: "Visor JSON"
        export: "Exportar resultados"
    diagram:
      title: "Diagramas ER interactivos"
      summary: "Antes de escribir el JOIN, sigue las claves foráneas que relacionan los envíos con los pedidos, los almacenes y los transportistas."
      alt: "Relaciones entre las ocho tablas."
      link: "Explorar el esquema"
      features:
        relations: "Claves foráneas"
        related: "Tablas relacionadas"
        arrange: "Arrastrar para reorganizar"
        open: "Abrir con doble clic"
    ssh:
      title: "Túneles SSH"
      summary: "Si varias bases de datos usan el mismo servidor de salto, basta con guardar un perfil SSH y elegirlo en cada conexión."
      alt: "Perfil SSH con autenticación mediante agente."
      link: "Configurar SSH"
      features:
        hops: "Varios saltos"
        auth: "Clave, agente o contraseña"
        alias: "Alias de hosts SSH"
        proxy: "Proxy HTTP CONNECT"
    mcp:
      title: "MCP para agentes de código"
      summary: "Conecta Codex, Claude Code, Cursor u otros agentes a SqlKit mediante MCP. Tú decides en qué conexiones pueden consultar el esquema y ejecutar consultas de solo lectura. La contraseña se queda en tu equipo."
      alt: "Configuración de Codex con permisos de solo lectura."
      link: "Configurar MCP"
      features:
        agents: "Varios agentes de IA"
        setup: "Comandos para copiar"
        inspect: "Inspección del esquema"
        read: "Consultas de solo lectura"
        policy: "Permisos por conexión"
        clients: "Clientes conectados"
  extras:
    title: "Otras herramientas SQL"
    jdbc:
      title: "Controladores JDBC"
      body: "SqlKit puede descargar Java y el controlador JDBC cuando una conexión los necesita."
    tls:
      title: "Certificados TLS"
      body: "Verifica el servidor con tu propia CA y añade un certificado de cliente."
    ddl:
      title: "Visor DDL"
      body: "Copia la sentencia CREATE de una tabla o vista."
    create:
      title: "Diseño de tablas"
      body: "Define las columnas, las claves y los valores predeterminados. Puedes revisar el SQL antes de crear la tabla."
    keyboard:
      title: "Atajos de teclado"
      body: "Con ⌘ + Enter o Ctrl + Enter se ejecuta la sentencia donde está el cursor."
    themes:
      title: "Temas claro y oscuro"
      body: "Usa el tema del sistema o elige uno para SqlKit."
    local:
      title: "Archivos locales"
      body: "Puedes abrir una base de datos SQLite y guardar scripts SQL en tu equipo."
    transfer:
      title: "Importación y exportación masivas"
      body: "Al importar archivos CSV, JSONL, SQL o Excel, puedes asignar las columnas y hacer una prueba antes de cargar los datos."
    assistant:
      title: "Asistente de IA"
      body: "Desde la barra lateral del editor, el asistente puede escribir SQL a partir de tu esquema o ayudarte a resolver un error."
  databases:
    title: "Bases de datos compatibles"
    guide: "Bases de datos y controladores (inglés)"
  install: "Instalar SqlKit"
  query: "Ejecutar una consulta"
  compare:
    title: "Una alternativa ligera a DBeaver"
    body: "En nuestro Mac con chip M5, SqlKit tardó 0,35 s en abrir la primera ventana y DBeaver Community, 2,76 s. Si usas controladores JDBC personalizados o tareas de transferencia guardadas, comprueba que funcionen en SqlKit antes de cambiar."
    download: "Tamaño del DMG"
    window: "Primera ventana"
    memory: "Memoria en reposo"
    note: "Los tiempos son las medianas de cinco arranques por aplicación, sin conexión a ninguna base de datos. Comparamos el DMG universal de SqlKit con el de DBeaver para Apple silicon."
    guide: "Comparativa y metodología (inglés)"
  questions: "Preguntas frecuentes"
  docs: "Documentación de SqlKit"
  faq:
    - question: "¿Qué incluye la edición gratuita?"
      answer: "SqlKit Community es de código abierto y se distribuye bajo la licencia Apache 2.0. Puedes guardar tantas conexiones como necesites, editar SQL, consultar planes de ejecución y exportar los resultados a CSV o JSON."
    - question: "¿Qué añade Ultimate?"
      answer: "Una sola suscripción cubre SqlKit y DocKit. En SqlKit incluye el asistente de IA, Agentic Data Studio, MCP, túneles SSH, diagramas ER y transferencias de datos en bloque. Puedes probar Ultimate gratis durante siete días."
      link: ["Comparar planes","/pricing"]
    - question: "¿Hace falta Java para usar MySQL y SQL Server en Linux?"
      answer: "No. SqlKit incluye los controladores de MySQL, SQL Server y PostgreSQL para Linux, macOS y Windows. Si otro motor requiere JDBC, puedes descargar el entorno Java y el controlador desde SqlKit."
      link: ["Conectar una base de datos","connect-to-database"]
    - question: "¿Puedo usar Ollama o LM Studio sin conexión?"
      answer: "Sí. Antes de desconectarte, descarga el modelo y los controladores que necesites. Inicia el servidor local del modelo, selecciónalo en SqlKit Ultimate y abre una base de datos local como SQLite. Para acceder a bases de datos remotas necesitas una conexión de red."
      link: ["Configurar un modelo local","agentic-datastudio"]
    - question: "¿Cómo doy acceso de solo lectura a Codex o Claude Code?"
      answer: "En SqlKit Ultimate, selecciona «Sin acceso» como permiso predeterminado de la IA y «Solo lectura» en la conexión que quieras compartir. Registra el puente MCP en tu asistente para que use esa conexión sin tener que copiar la contraseña."
      link: ["Configurar MCP","mcp-bridge"]
    - question: "¿Qué recibe el proveedor de IA?"
      answer: "El proveedor puede recibir tus preguntas, detalles del esquema y resultados de consultas. Las credenciales de la base de datos se quedan en tu equipo. Tú decides qué conexiones puede usar el agente y qué puede hacer en cada una."
      link: ["Revisar los permisos de IA","ai-permissions"]
    - question: "¿Cómo gestiono MongoDB y DynamoDB?"
      answer: "DocKit es nuestro cliente para bases de datos NoSQL. Con la edición gratuita Community puedes gestionar MongoDB, DynamoDB, Elasticsearch, OpenSearch y EasySearch."
      link: ["Ver DocKit","/products/dockit/"]
---
