---
title: "AnyTerm | Terminal y tmux"
description: "Usa las marcas del intérprete para revisar comandos fallidos. Si prevés cortes de conexión, ejecuta las tareas interactivas largas en una sesión remota de tmux."
outline: [2, 3]
---

# Terminal y tmux

Usa las marcas del intérprete para revisar comandos fallidos. Si prevés cortes de conexión, ejecuta las tareas interactivas largas en una sesión remota de tmux.

## Examinar un comando

1. En un panel SSH, abre **Session activity → Settings**. Automatic lee las marcas existentes. Si faltan comandos, selecciona Bash 4.4 o posterior, Zsh o Fish y abre una nueva pestaña SSH normal.
2. Ejecuta una comprobación y abre **Commands**. Elige el panel activo para ver los bloques recientes, su duración y el código de salida cuando esté disponible.
3. Con el historial activo, escribe dos caracteres en un intérprete integrado. Acepta la sugerencia con Alt + Flecha derecha (Opción + Flecha derecha en Mac) o descártala con Esc.

<DocsFigure src="/anyterm/activity-en.webp" :crop="[664, 228, 1152, 1044]" alt="Comprobación fallida en la actividad de la sesión" caption="El código de salida 1 indica que falló la comprobación. Revisa la salida antes de compartirla." :width="2480" :height="1500" eager />

## Continuar el trabajo con tmux

Instala tmux en la máquina remota. Crea una sesión en **Session activity → tmux** e inicia en ella la compilación o el agente de programación. Con los atajos predeterminados, pulsa Ctrl+B y luego D para salir sin cerrarla. Al reconectar, actualiza la lista y elige **Attach**.

<DocsFigure src="/anyterm/tmux-en.webp" :crop="[660, 410, 1160, 680]" alt="Sesión de tmux build sin clientes conectados" caption="Selecciona Attach junto a build para volver a la sesión existente." :width="2480" :height="1500" />

**Restore and connect** recupera la distribución de paneles. Los intérpretes normales se inician de nuevo. Si el servidor se reinicia, también puede cerrar tmux. Si la integración temporal altera el indicador, vuelve a Automatic y abre otra terminal.

## Guías relacionadas

<div class="docs-section-links">

- [SFTP y edición de archivos](/es/docs/anyterm/sftp)
- [Asistente de IA](/es/docs/anyterm/assistant)

</div>
