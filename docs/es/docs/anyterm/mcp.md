---
title: "Permisos de MCP, actividad de agentes y toma de control en AnyTerm"
description: "Conecta Claude Code, Codex o Cursor a AnyTerm mediante MCP local por stdio, aplica permisos por host y por pestaña, aprueba comandos y toma el control de terminales activas."
outline: [2, 3]
---

# Permisos de MCP

AnyTerm incorpora un puente local de Model Context Protocol (MCP) para que agentes de programación externos como Claude Code, OpenAI Codex, Cursor, Windsurf u OpenCode puedan inspeccionar registros, revisar recursos o ejecutar comandos aprobados en hosts guardados sin recibir jamás tus contraseñas SSH, claves privadas ni semillas OTP.

El puente viene desactivado por defecto, se ejecuta únicamente en tu equipo local y no requiere cuenta ni suscripción de GEEKFUN.

## Conecta un cliente MCP local

<DocsSteps>

### Activa el puente y autoriza un host de prueba

Abre **Agents → Client access**, activa el puente local y habilita solo las capacidades concretas que necesites en un host de prueba que no sea de producción. Mantén abierta la aplicación de escritorio AnyTerm mientras el cliente esté conectado.

### Apunta tu cliente MCP por stdio a AnyTerm

Configura tu agente de programación para iniciar el ejecutable instalado de AnyTerm pasando `mcp-serve` como único argumento (sustituye la ruta del ejecutable por la ubicación real en tu sistema operativo). No pongas credenciales SSH ni claves de host en la configuración del cliente MCP.

::: code-group

```json [macOS (Claude Code / Cursor)]
{
  "mcpServers": {
    "anyterm": {
      "command": "/Applications/AnyTerm.app/Contents/MacOS/anyterm",
      "args": ["mcp-serve"]
    }
  }
}
```

```json [Windows (x64)]
{
  "mcpServers": {
    "anyterm": {
      "command": "C:\\Program Files\\AnyTerm\\anyterm.exe",
      "args": ["mcp-serve"]
    }
  }
}
```

```json [Linux (.deb / .rpm)]
{
  "mcpServers": {
    "anyterm": {
      "command": "/usr/bin/anyterm",
      "args": ["mcp-serve"]
    }
  }
}
```

:::

Si además utilizas compilaciones de Data Studio MCP (`@geek-fun/data-studio-mcp`) con soporte para AnyTerm, detectarán automáticamente el puente de escritorio en ejecución.

### Comparte una pestaña y comprueba la aprobación

Los permisos por host y la visibilidad de la terminal son controles independientes. Comparte la salida de terminal solo para la pestaña SSH deseada y pide después a tu agente de programación que ejecute `pwd` en ese host de prueba. Abre **Agents → Activity**, verifica el cliente solicitante, el host de destino y el comando exacto, rechaza la primera solicitud para confirmar que el bloqueo funciona y vuelve a intentarlo aprobándola una sola vez.

</DocsSteps>

<DocsFigure src="/anyterm/agents-en.webp" :crop="[1392, 0, 1088, 708]" alt="Solicitud de aprobación MCP para pwd" caption="Agents → Activity muestra el cliente solicitante, el host de destino, el entorno y el comando exacto junto a los botones Approve y Deny." :width="2480" :height="1500" eager />

## Modelo de permisos y revisión en dos capas

AnyTerm vincula cada solicitud de un agente a su cliente local autenticado, al host de destino, al ID de sesión en ejecución y al plazo de revisión:

| Ámbito | Qué controla | Límite de seguridad |
| --- | --- | --- |
| **Permisos por host** (**Agents → Client access**) | Qué hosts guardados y qué capacidades puede solicitar un cliente externo. | Una política de solo lectura no puede ejecutar comandos de shell, ni siquiera `pwd`. |
| **Compartición por pestaña** | Si un cliente MCP puede leer la salida de terminal, inspeccionar archivos o ejecutar comprobaciones en una pestaña abierta concreta. | Las pestañas no compartidas siguen siendo invisibles; cerrar una pestaña invalida su identidad de ejecución. |
| **Revisión de comandos y archivos** | Comandos en primer plano (en modo Ask), comandos en segundo plano (`anyterm__run_command` con `background: true`), acciones destructivas y sustituciones de archivos. | Las sustituciones de archivos validan la revisión esperada; si el archivo cambió, se exige una nueva lectura y decisión. |
| **Comprobaciones fijas de recursos** | Una muestra puntual de recursos en Linux o un permiso temporal de 5 minutos acotado a ese destino exacto. | Dejar de compartir, bloquear la bóveda, cambiar de destino o limpiar tareas revoca el alcance de inmediato. |
| **Escritorios remotos y bóveda** | Pantallas RDP/VNC, teclado/puntero/portapapeles y bóvedas bloqueadas. | Los permisos de agentes nunca conceden control sobre escritorios remotos ni pueden desbloquear una bóveda bloqueada. |

## Rastrea la actividad, toma el control o detén todos los agentes

Abre **Agents** para supervisar y controlar cada acción de los agentes en todos tus hosts abiertos:

- **Needs attention**: Filtra directamente aprobaciones pendientes, solicitudes de entrada, revisiones caducadas, fallos y resultados inciertos. Busca por host, entorno, ruta, capacidad, solicitante o ID de solicitud, y despliega cualquier fila para revisar su cronología de eventos.
- **Take over**: Pulsa **Take over** en una tarea para bloquear de inmediato nuevas acciones de ese solicitante en la terminal afectada, cancelar las decisiones pendientes y saltar directo al panel original para terminar el trabajo a mano.
- **Revoke caller frente a Revoke all access**: **Revoke caller** bloquea esa conversación o sesión de cliente concreta durante el proceso actual de la aplicación. Para cortar también nuevas sesiones de clientes, retira los permisos de host en **Client access** o pulsa **Revoke all access** (la detención global persiste entre reinicios; pulsar **Resume agent access** después nunca vuelve a ejecutar comandos antiguos ni reabre pestañas compartidas).
- **Tareas en segundo plano (Agent jobs)**: Los comandos aprobados en segundo plano devuelven un `job_id` que los clientes pueden consultar o cancelar mediante `anyterm__command_job` (`status` / `cancel`) mientras la sesión SSH siga abierta (hasta 6 tareas simultáneas y tope de 24 horas). Usa **Mute jobs 30 min** para silenciar avisos de finalización sin ocultar las solicitudes de aprobación.

::: warning Verifica el estado remoto tras una cancelación o `Outcome unknown`
Cancelar un comando en segundo plano envía `TERM` y cierra el canal de ejecución SSH, lo cual no garantiza que los procesos hijos desacoplados hayan finalizado. Si una tarea acaba como **Outcome unknown** o falla a mitad de camino, inspecciona manualmente el proceso o el archivo remoto antes de repetir un comando con efectos secundarios.
:::

## Frontera de confianza local

El puente de escritorio autentica a los clientes locales mediante una credencial bearer por sesión y conserva una auditoría inmutable separada del historial de chat. Limpiar tareas finalizadas elimina permisos temporales de diagnóstico y la caché en memoria de vistas previas filtradas (hasta 8 lecturas de `64 KiB` cada una), manteniendo vigentes las restricciones de solicitantes bloqueados. Protege tu cuenta local del sistema operativo: cualquier proceso local capaz de leer las credenciales de descubrimiento de tu usuario del sistema comparte esa misma frontera de confianza local.

## Siguientes pasos

<DocsCardGrid :cols="2">
  <DocsCard
    title="Asistente de IA"
    description="Usa el Asistente integrado junto a clientes MCP locales compartiendo las mismas reglas de Command safety."
    href="/es/docs/anyterm/assistant"
    icon="sparkles"
  />
  <DocsCard
    title="Bóveda de credenciales"
    description="Descubre cómo la bóveda local protege tus secretos para que los clientes MCP nunca vean contraseñas ni claves privadas."
    href="/es/docs/anyterm/credential-vault"
    icon="shield"
  />
</DocsCardGrid>
