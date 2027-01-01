---
title: "Asistente de IA en AnyTerm"
description: "Configura tu propio proveedor de modelos con almacenamiento de claves en la bóveda local, revisa extractos filtrados de la terminal, compacta el contexto y bloquea comandos inseguros antes de ejecutarlos."
outline: [2, 3]
---

# Asistente de IA

AnyTerm incluye un Asistente de IA opcional con tu propio proveedor de modelos, integrado directamente junto a tu terminal. No necesitas cuenta ni suscripción de GEEKFUN para usarlo, y puedes dejarlo totalmente sin configurar si prefieres trabajar únicamente con SSH, SFTP y escritorios remotos.

## Configura un proveedor y revisa un error

<DocsSteps>

### Añade un proveedor de modelos

Abre **Settings → Assistant** y configura uno o varios proveedores de modelos, modelos específicos y controles de razonamiento. Todas las claves API que introduzcas se cifran dentro de tu bóveda local Stronghold y se envían únicamente al endpoint del proveedor que configures.

### Adjunta contexto filtrado de forma deliberada

Abre el Asistente desde una pestaña SSH conectada. Ante un comando fallido, pulsa **Review with AI** dentro de **Session activity** para preparar un extracto filtrado del fallo. Revisa el texto preparado antes de enviarlo y retira cualquier nombre de host interno, token o dato confidencial que permanezca tras el filtrado automático. Nada se envía por su cuenta, y preparar un extracto conserva cualquier borrador que ya tuvieras escrito.

### Revisa los comandos propuestos antes de actuar

Haz una pregunta concreta basada en el error, por ejemplo: `"El endpoint de caché devolvió 503 tras 506 ms. ¿Qué registro debería leer primero?"` Comprueba el comando sugerido, el host de destino, el directorio de trabajo y el usuario remoto. Cópialo o insértalo en la shell mediante pegado entre corchetes como borrador editable; ejecutarlo sigue siendo una decisión explícita tuya.

</DocsSteps>

<DocsFigure src="/anyterm/assistant-en.webp" alt="Respuesta del asistente a un error HTTP 503" caption="Revisa tanto el extracto preparado de la terminal como cualquier comando propuesto antes de insertarlo o ejecutarlo en un servidor." :crop="[1532, 0, 948, 1270]" :width="2480" :height="1500" eager />

## Presupuesto de contexto, seguridad de comandos y tareas en segundo plano

- **Compactar contexto**: Las sesiones largas de diagnóstico acumulan tokens rápidamente. Consulta el contador de tokens en directo en el panel del Asistente y pulsa **Compact context** para resumir los mensajes anteriores sin perder el hilo de la investigación activa.
- **Reglas de seguridad de comandos**: Abre **Settings → Assistant → Command safety** para definir patrones de comandos bloqueados (como borrados destructivos, reinicios de cortafuegos o apagados del sistema). Estas reglas se aplican por igual a las propuestas del Asistente y a las solicitudes MCP locales.
- **Aprobación y tareas en segundo plano**: Cuando pides al Asistente que ejecute un comando directamente o lance una tarea no interactiva en segundo plano, AnyTerm exige una revisión explícita vinculada al host y a la sesión exactos. Sigue las tareas activas en **Session activity → Agent jobs** (hasta 6 tareas simultáneas y un límite de 24 horas por tarea) o ve a **Agents** para ver la cronología multi-host y los controles de toma de control.

## Qué datos salen de tu equipo

| Categoría de datos | ¿Se envía a tu proveedor de IA configurado? |
| --- | --- |
| Tu consulta y los extractos de terminal que adjuntes explícitamente | Sí, al endpoint del proveedor elegido (revisa su política de retención de datos y sus tarifas) |
| Contraseñas guardadas, claves privadas SSH, semillas OTP y contraseña maestra de la bóveda | **Nunca**; los secretos permanecen en la bóveda local Stronghold |
| Salida de terminal de pestañas que no hayas adjuntado ni compartido | **Nunca** |

Si buscas orientación general sin compartir salida de terminal, omite el extracto y describe el síntoma con tus propias palabras.

## Siguientes pasos

<DocsCardGrid :cols="2">
  <DocsCard
    title="Permisos de MCP y control de agentes"
    description="Conecta agentes de programación externos como Claude Code, Codex o Cursor con aprobación por comando y Take over."
    href="/es/docs/anyterm/mcp"
    icon="lock"
  />
  <DocsCard
    title="Terminal y tmux"
    description="Activa la integración de shell para que los comandos fallidos aparezcan en Session activity listos para Review with AI."
    href="/es/docs/anyterm/terminal-and-tmux"
    icon="terminal"
  />
</DocsCardGrid>
