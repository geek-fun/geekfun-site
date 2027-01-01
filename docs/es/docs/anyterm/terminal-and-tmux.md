---
title: "Sesiones de terminal, shells locales y recuperación con tmux en AnyTerm"
description: "Trabaja en terminales SSH y WSL locales con xterm.js, inspecciona bloques de salida con integración de shell, personaliza fuentes y reconecta sesiones remotas de tmux."
outline: [2, 3]
---

# Terminal y tmux

Cada panel de terminal en AnyTerm ejecuta una sesión PTY interactiva completa respaldada por `xterm.js`, con soporte para programas a pantalla completa (`vim`, `neovim`, `htop`, `btop`, `less`, `man`), colores, autocompletado con tabulador, búsqueda, borradores de comandos por panel y atajos de teclado configurables.

Puedes combinar sesiones SSH, terminales locales, archivos SFTP y escritorios RDP o VNC dentro de una sola barra global de pestañas y un árbol de paneles divididos ajustables (`SSH + Files`, `SSH + RDP`, `Local + Remote`), además de intercambiar, maximizar o desacoplar paneles sin interrumpir las conexiones activas.

## Shells locales y Windows WSL

Junto a tus pestañas SSH remotas, abre shells locales directamente desde **New session** para ejecutar scripts locales, comandos de Git o herramientas de contenedores en el mismo espacio de trabajo dividido. En Windows, AnyTerm detecta automáticamente las distribuciones de WSL instaladas para abrir una shell de WSL junto a tus paneles SSH de producción sin cambiar de aplicación.

## Inspecciona resultados de comandos con integración de shell

Abre **Session activity** junto a Find en un panel SSH para consultar los bloques de comandos recientes, el tiempo transcurrido y los códigos de salida.

<DocsSteps>

### Elige un modo de integración de shell

Abre **Session activity → Settings → Shell on this host**. Por defecto, **Automatic** mantiene tu shell de inicio de sesión habitual y lee las marcas OSC 7, 133 y 633 existentes. Si **Commands** permanece vacío, cambia a **Bash 4.4+**, **Zsh**, **Fish** o **PowerShell 7+** (`pwsh`) y abre una nueva pestaña SSH normal.

### Revisa bloques de comandos y salida

Ejecuta un comando y abre **Commands**. Selecciona el panel activo para ver hasta 100 bloques recientes con su duración, código de salida y un extracto acotado de la salida visible. Haz clic en cualquier ruta Unix reconocida (como `/tmp/build.log` o `./src/main.rs:21`) para abrirla directamente en el editor remoto SFTP.

<DocsFigure src="/anyterm/activity-en.webp" :crop="[664, 228, 1152, 1044]" alt="Comprobación de estado fallida en Session activity" caption="Los bloques de comandos registran el estado de salida y la duración. Pulsa Review with AI en un bloque fallido para preparar un extracto filtrado." :width="2480" :height="1500" eager />

### Aprovecha sugerencias de historial por host

Con el historial de comandos activado en un prompt integrado, escribe al menos dos caracteres visibles para ver sugerencias extraídas de los comandos recientes y frecuentes de ese host guardado. Pulsa <kbd>Alt</kbd>+<kbd>Flecha derecha</kbd> (<kbd>Opción</kbd>+<kbd>Flecha derecha</kbd> en macOS) o haz clic en la sugerencia para aceptarla, o pulsa <kbd>Esc</kbd> para descartarla.

</DocsSteps>

::: info Cómo se comportan los hooks temporales de shell
Seleccionar una shell explícita (**Bash 4.4+**, **Zsh**, **Fish** o **PowerShell 7+**) inicia una shell interactiva que no es de inicio de sesión con hooks temporales, sin modificar tus archivos de arranque. Al no ser una shell de login, las entradas de `PATH` definidas únicamente en `.bash_profile`, `.zprofile` o bloques `status is-login` de Fish podrían no cargarse. Elige **Automatic** para conservar el entorno de inicio de sesión normal, u **Off** para desactivar marcas, sugerencias y rutas clicables en ese host.
:::

## Personaliza el renderizado de terminal y la entrada para CLI de IA

Abre **Settings → Terminal settings** para ajustar la legibilidad y la compatibilidad con CLI interactivas:

- **Fuentes y símbolos Nerd Font**: Elige cualquier fuente monoespaciada instalada en tu equipo (incluidas variantes con parches Nerd Font o Powerline) y comprueba el espaciado en directo. Los cambios se aplican a los paneles abiertos sin reconectar.
- **Contraste y paletas de color**: Deja el contraste mínimo en `1` para conservar los colores originales del tema, o súbelo para mejorar la lectura de colores ANSI tenues. Las paletas importadas siguen disponibles por separado para tema claro y oscuro.
- **Modo de ancho Unicode**: Las nuevas terminales usan clústeres de grafemas Unicode 15 para texto CJK y emojis. Si un programa remoto antiguo asume anchos heredados, cambia a Unicode 15 sin agrupamiento o a Unicode 6 y abre un panel nuevo.
- **Resaltado de entrada**: Activa **Highlight commands as I type** en **Session activity → Settings** para colorear la entrada escrita en prompts reconocidos.
- **Prompts multilínea para CLI de IA**: Al usar Claude Code, Codex CLI o Gemini CLI con pegado entre corchetes activado, pulsa <kbd>Shift</kbd>+<kbd>Enter</kbd> para insertar un salto de línea sin enviar el mensaje. Para comandos largos, redáctalos en **Command Mode**, revísalos y pulsa **Insert**.

## Mantén vivas las tareas largas con tmux

Las shells normales terminan cuando se cae el transporte SSH. Para compilaciones largas, migraciones o agentes de programación remotos, ejecútalos dentro de `tmux` en el servidor:

1. Asegúrate de que `tmux` esté instalado en el host remoto.
2. Abre **Session activity → tmux** y pulsa **New tmux session** (o **Refresh** y luego **Attach** en una sesión existente sin desconectar a otros clientes).
3. Con los atajos predeterminados de tmux, pulsa <kbd>Ctrl</kbd>+<kbd>B</kbd> y después <kbd>D</kbd> para desconectarte dejando el proceso en ejecución.

<DocsFigure src="/anyterm/tmux-en.webp" :crop="[660, 410, 1160, 680]" alt="Sesión de tmux desacoplada llamada build" caption="Actualiza la lista remota de tmux al reconectar y pulsa Attach para retomar exactamente la misma sesión." :width="2480" :height="1500" />

Antes de volver a acoplarse, AnyTerm verifica el PID del servidor remoto de tmux, el ID de sesión y la marca de tiempo de creación, de modo que nunca se conecta por error a un nombre de sesión reutilizado. Si una conexión se interrumpe de forma inesperada, AnyTerm realiza un reintento automático para una pestaña de tmux intacta, salvo que hayas cambiado el destino guardado, la ruta o las credenciales.

## Restaura la distribución del espacio de trabajo al reiniciar

Cuando vuelves a abrir AnyTerm, **Restore and connect** en **Hosts** recupera tu barra de pestañas anterior, los árboles de paneles divididos mixtos, las proporciones y el foco:

- **Sesiones de tmux verificadas**: Se vuelven a acoplar automáticamente.
- **Shells normales**: Se inician limpias y muestran un botón explícito **Return to directory** cuando hay un directorio verificado guardado, sin ejecutar automáticamente comandos de shell a partir de una instantánea.
- **Límites de seguridad**: La instantánea local de diseño excluye secretos, historial de desplazamiento, contenido del portapapeles, fotogramas de escritorio y sesiones compartidas de MCP. Los escritorios remotos cerrados por una toma de control desde la consola local nunca se reconectan automáticamente. Pulsa **Discard** para descartar la instantánea, o desactiva la restauración al inicio en **Session activity → Settings**.

## Siguientes pasos

<DocsCardGrid :cols="2">
  <DocsCard
    title="SFTP y edición de archivos"
    description="Sigue el directorio de tu terminal en un panel SFTP dividido y edita archivos con seguridad."
    href="/es/docs/anyterm/sftp"
    icon="folder"
  />
  <DocsCard
    title="Asistente de IA"
    description="Envía un bloque filtrado de un comando fallido a tu modelo configurado y revisa las soluciones propuestas."
    href="/es/docs/anyterm/assistant"
    icon="sparkles"
  />
</DocsCardGrid>
