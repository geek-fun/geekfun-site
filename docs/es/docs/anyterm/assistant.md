---
title: "AnyTerm | Asistente de IA"
description: "Consulta al asistente sobre un problema en la terminal y elige qué información enviar al proveedor del modelo."
outline: [2, 3]
---

# Asistente de IA

Consulta al asistente sobre un problema en la terminal y elige qué información enviar al proveedor del modelo.

## Revisar una solicitud fallida

1. En **Settings → Assistant**, configura el proveedor y el modelo. Añade credenciales si las exige el proveedor. Para trabajar solo con SSH puedes omitir la configuración.
2. Abre el asistente en una terminal conectada. En Session activity, selecciona **Review with AI** en el comando fallido y revisa el extracto. Elimina los datos confidenciales que queden tras el filtrado automático.
3. Haz una pregunta concreta, por ejemplo «El servicio de caché devolvió un 503 tras 506 ms. ¿Qué registro debería consultar primero?». Comprueba la ruta y el host antes de copiar o insertar un comando.

<DocsFigure src="/anyterm/assistant-en.webp" alt="Respuesta del asistente al error HTTP 503" caption="El asistente sugiere consultar el registro de caché. Puedes revisar el comando antes de ejecutarlo." :crop="[1532, 0, 948, 1270]" :width="2480" :height="1500" eager />

## Decidir qué datos enviar

El proveedor recibe la pregunta y el contexto incluido. Consulta su política de datos y sus tarifas. Para una consulta general, omite el extracto y describe el síntoma con tus palabras.

Un comando sugerido puede modificar el sistema. Comprueba los argumentos, la cuenta y el directorio de trabajo antes de ejecutarlo. En **Command safety** puedes bloquear patrones no deseados.

## Guías relacionadas

<div class="docs-section-links">

- [Terminal y tmux](/es/docs/anyterm/terminal-and-tmux)
- [Permisos de MCP](/es/docs/anyterm/mcp)

</div>
