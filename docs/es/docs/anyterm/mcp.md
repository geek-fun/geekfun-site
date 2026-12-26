---
title: "AnyTerm | Permisos de MCP"
description: "Da acceso a un agente de programación externo a un host de prueba mediante el puente MCP local. El acceso al host y la lectura de la salida de la terminal se autorizan por separado."
outline: [2, 3]
---

# Permisos de MCP

Da acceso a un agente de programación externo a un host de prueba mediante el puente MCP local. El acceso al host y la lectura de la salida de la terminal se autorizan por separado.

## Conectar un cliente local

1. En **Agents → Client access**, activa el puente y concede solo las funciones necesarias para una conexión de prueba. Mantén abierta la aplicación de escritorio.
2. Si el cliente admite stdio, usa como comando la ruta real del ejecutable instalado de AnyTerm y pasa `mcp-serve` como único argumento. No incluyas secretos SSH en la configuración del cliente.
3. Comparte solo la salida de la pestaña elegida. Pide al cliente que solicite `pwd` en el host de prueba. En **Agents → Activity**, revisa el cliente, el destino y el comando. Rechaza la primera solicitud, repítela y aprueba una sola vez.

<DocsFigure src="/anyterm/agents-en.webp" :crop="[1392, 0, 1088, 708]" alt="Solicitud MCP para ejecutar pwd" caption="El panel muestra el cliente local, el destino y el comando exacto junto a los controles de aprobación." :width="2480" :height="1500" eager />

## Revocar y comprobar

Deja de compartir la pestaña y retira el permiso del host. Repite la solicitud y verifica que ya no pueda ejecutarse con el permiso anterior. Consulta la decisión en el registro de actividad.

Para un comando aprobado en segundo plano, mantén la conexión SSH. Sigue el progreso en **Agent jobs** y comprueba el proceso remoto tras cancelarlo. Un proceso hijo independiente podría continuar.

## Guías relacionadas

<div class="docs-section-links">

- [Asistente de IA](/es/docs/anyterm/assistant)
- [Bóveda de credenciales](/es/docs/anyterm/credential-vault)

</div>
