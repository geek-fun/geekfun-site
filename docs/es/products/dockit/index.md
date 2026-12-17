---
layout: dockit-landing
title: DocKit | Cliente NoSQL de escritorio con agente de IA
description: "DocKit es un cliente NoSQL de código abierto para MongoDB, Elasticsearch, OpenSearch, DynamoDB y EasySearch. Community es gratis. Ultimate incluye un agente de IA y MCP."
ogImage: https://www.geekfun.club/og/dockit-en.png

landing:
  category: "Cliente NoSQL de escritorio"
  intro: "Consulta MongoDB, Elasticsearch, OpenSearch, DynamoDB y EasySearch en una sola aplicación de escritorio de código abierto. Si falta un registro, el agente de IA de DocKit Ultimate puede buscarlo en varias bases de datos."
  download: "Descargar para {os}"
  trial: "Prueba gratuita"
  trial7: "Probar Ultimate gratis 7 días"
  free: "Gratis y de código abierto"
  alt:
    elasticsearch: "Consulta de Elasticsearch, respuesta JSON y desglose por ciudad en el asistente de DocKit."
    mongodb: "Editor de MongoDB en DocKit con los campos anidados de un documento desplegado"
    dynamodb: "Consultas PartiQL y registros de DynamoDB en la tabla de resultados de DocKit"
    opensearch: "Panel de OpenSearch en DocKit con el alias catalog-live, el estado de los índices y el número de documentos"
    easysearch: "Conexiones guardadas en DocKit, incluidos los clústeres de EasySearch"
    builder: "Consulta visual de DynamoDB con clave de partición, filtros y resultados"
    cluster: "Uso de memoria y disco por nodo y estado de los índices de Elasticsearch en DocKit"
    collections: "Tamaño y número de documentos de cada colección de MongoDB en DocKit"
    history: "Petición de Elasticsearch y su cuerpo JSON en el historial de consultas de DocKit"
    files: "Panel de archivos de DocKit con iconos distintos para .mongo, .partiql y .search y el archivo orders.partiql seleccionado"
  play: "Ver demostración"
  zoom: "Ampliar imagen"
  close: "Cerrar"
  studio: "Tú decides qué conexiones puede usar el agente y qué acciones requieren tu aprobación. Después de hacer una pregunta, abre cualquier paso para ver la consulta y el resultado."
  explore:
    - "Analizar"
    - "En noviembre se pagaron 14 500 pedidos en cuatro regiones. ¿Cuál registró más reembolsos? ¿En qué regiones superó el 3 % la tasa de reembolso?"
  diagnose:
    - "Investigar"
    - "MongoDB muestra 42 unidades de TR-284 en stock, pero Elasticsearch indica que no queda ninguna. ¿Por qué no aparece el producto en la búsqueda de la tienda?"
  manage:
    - "Gestionar"
    - "Para consultar los pedidos abiertos de un almacén, del más reciente al más antiguo, el agente propone un índice compuesto. Revisa los campos y el orden antes de aprobar su creación."
  bridge:
    - "MCP"
    - "Conecta Codex a DocKit por MCP. Con acceso de solo lectura, Codex puede examinar el esquema y consultar los datos sin modificarlos."
  sample: "Las demos usan datos y conversaciones simulados."
  models: "Usa tu propia clave de API de OpenAI, Anthropic o DeepSeek, o ejecuta un modelo local con Ollama o LM Studio."
  databases: "Cinco bases de datos en una aplicación"
  elasticsearch:
    - "¿Qué documentos cumplen el filtro?"
    - "Ajusta el filtro a la izquierda y revisa el JSON a la derecha. El editor sugiere campos según el mapeo del índice. Guarda las consultas en archivos .search para reutilizarlas."
    - "Editor de Elasticsearch"
    - "Comparar con Kibana"
  mongodb:
    - "Edita campos anidados"
    - "Despliega un documento en los resultados para ver sus campos anidados y editar valores sin abrir otra consola."
    - "Consultas en MongoDB"
    - "Comparar con MongoDB Compass"
  dynamodb:
    - "Busca por clave de partición"
    - "Escribe PartiQL o elige la clave de partición y los filtros en el editor visual. Puedes pasar de una página a otra y editar los elementos en la tabla."
    - "Consultas en DynamoDB"
    - "Comparar con Dynobase"
  opensearch:
    - "¿Qué índice usa la tienda?"
    - "Ejecuta GET /_alias en el editor para ver a qué índice apunta cada alias. En este caso, catalog-live apunta a catalog-v42. El panel de administración de Ultimate muestra los alias, el número de documentos y el estado de cada índice."
    - "Índices de OpenSearch"
    - "Comparar con OpenSearch Dashboards"
  easysearch:
    - "Una conexión para cada clúster"
    - "Indica el servidor y el puerto de EasySearch. Prueba la conexión con autenticación básica o una clave de API antes de abrir el editor."
    - "Conectar EasySearch"
  work: "Herramientas para el día a día"
  editor:
    - "Editor con autocompletado"
    - "En este ejemplo, 342 pedidos tardaron más de 5 días en llegar. Para agruparlos por región, escribe shipping_ en el editor de ES|QL y elige shipping_region entre los campos sugeridos."
  builder:
    - "Consultas visuales"
    - "Puedes filtrar una tabla o un índice de DynamoDB por clave. Si dejas en blanco la clave de partición, DocKit te avisa antes de ejecutar un Scan."
  cluster:
    - "Estado del clúster"
    - "El clúster de Elasticsearch está en verde, pero coord-2 usa el 94 % de la RAM. En Ultimate puedes comparar el uso del heap de la JVM, la RAM y el disco de cada nodo."
  collections:
    - "Colecciones"
    - "En MongoDB, estos 99 productos ocupan casi el doble de espacio que los 100 pedidos. En Ultimate puedes comparar el número de documentos y el espacio que ocupa cada colección."
  export:
    - "Importación y exportación por lotes"
    - "Community exporta los resultados en CSV o JSON. Con Ultimate puedes asignar campos y transferir datos en segundo plano entre archivos y tu base de datos."
  history:
    - "Historial"
    - "Marca una consulta como favorita para repetirla cuando vuelvas a abrir la misma conexión."
  files:
    - "Archivos locales"
    - "Guarda archivos .search, .mongo y .partiql junto al código y compara consultas en distintas pestañas."
  privacy: "¿Qué datos se guardan en tu equipo?"
  local: "DocKit guarda las consultas y el historial en tu equipo. Puedes editar archivos sin conexión y volver a conectarte cuando quieras ejecutar una consulta."
  cloud: "Con Ollama o LM Studio puedes ejecutar un modelo en tu equipo. Si usas un modelo en la nube, el proveedor podría recibir tu pregunta, el esquema de la base de datos y los resultados."
  permissions: "Revisar permisos de IA"
  settings: "Elige el proveedor en los ajustes de DocKit."
  plans: "Community y Ultimate"
  community: "Con DocKit Community puedes conectarte a las cinco bases de datos sin iniciar sesión. Escribe consultas con autocompletado, aplica filtros visuales y exporta los resultados en CSV o JSON."
  cost: "9,90 USD al mes o 99 USD al año"
  ultimate: "Una suscripción a Ultimate cubre DocKit y SqlKit. En DocKit incluye Agentic Data Studio, el puente MCP, la gestión de clústeres y las transferencias por lotes."
  pricing: "Comparar planes"
  questions: "Preguntas frecuentes"
  final: "Descargar DocKit"
  install: "Guía de instalación"
  faq:
    - question: "¿Qué es DocKit?"
      answer: "DocKit es un cliente NoSQL de código abierto para macOS, Windows y Linux. Permite editar consultas, examinar documentos y comparar resultados de distintas conexiones."
    - question: "¿DocKit es gratuito y de código abierto?"
      answer: "Sí. DocKit Community es gratuito y se distribuye con la licencia Apache 2.0. No necesitas una cuenta para conectarte a una base de datos ni para hacer consultas."
    - question: "¿Con qué bases de datos funciona DocKit?"
      answer: "MongoDB, DynamoDB, Elasticsearch, OpenSearch y EasySearch. Para PostgreSQL o MySQL puedes usar SqlKit."
      link: { text: "SqlKit", path: "/products/sqlkit/" }
    - question: "¿Puedo usar DocKit sin IA?"
      answer: "Sí. Con Community puedes escribir y ejecutar consultas sin configurar un modelo ni pagar una suscripción."
    - question: "¿Puedo usar un modelo de IA local con DocKit?"
      answer: "Sí. En DocKit Ultimate, selecciona Ollama o LM Studio e introduce la dirección del servicio local. No hace falta una clave de API de un proveedor en la nube."
    - question: "¿Necesito Ultimate para usar MCP en DocKit?"
      answer: "Sí. Para usar las conexiones guardadas a través del puente MCP de DocKit, inicia sesión con Ultimate o activa la prueba gratuita de 7 días. El paquete MCP de Data Studio Agent es de código abierto."
    - question: "¿Puede el agente modificar mis datos?"
      answer: "Solo si tanto la cuenta de la base de datos como los permisos de IA de DocKit autorizan la escritura. Para investigar un problema, elige el acceso de solo lectura. En Agentic Data Studio, el modo Ask te permite revisar los cambios antes de aplicarlos."
    - question: "¿Necesito otra suscripción para SqlKit?"
      answer: "No. Inicia sesión en ambas aplicaciones con tu cuenta de Ultimate."
---
