---
title: "Documentación de AnyTerm | Guías de SSH, SFTP, escritorio remoto y MCP"
description: "Documentación completa de AnyTerm v0.1.0 para macOS, Windows y Linux: instala la aplicación nativa, protege tus credenciales en la bóveda local, conéctate por SSH, SFTP, RDP o VNC y controla el acceso de los agentes de IA."
outline: [2, 3]
---

# Documentación de AnyTerm

AnyTerm es un espacio de trabajo remoto nativo y de código abierto creado con Rust y Tauri para macOS, Windows y Linux. Reúne terminales SSH, shells locales (incluido Windows WSL), edición de archivos por SFTP, escritorios remotos RDP y VNC, monitorización de hosts, una bóveda local cifrada de credenciales y controles granulares para agentes de IA en una sola ventana.

Todas las funciones incluidas en AnyTerm operan en local bajo licencia Apache 2.0, sin cuenta de GEEKFUN, sin suscripción y sin telemetría.

## Cómo organiza AnyTerm el trabajo remoto

Antes de añadir tu primer servidor, conviene conocer cómo se relacionan los cuatro conceptos básicos del espacio de trabajo:

| Concepto | Qué contiene | Dónde se guarda |
| --- | --- | --- |
| **Host** | Una máquina lógica: nombre visible, dirección, sistema operativo detectado, etiqueta de entorno y etiquetas. | En la base de datos SQLite local (`anyterm.db`) |
| **Conexión** | Un protocolo y una cuenta en ese host: cuentas SSH, rutas de salto, reenvíos de puertos o perfiles RDP y VNC. | Asociada a un host; un mismo host puede tener varias conexiones |
| **Keychain** | Secretos reutilizables con nombre: contraseñas, claves privadas SSH, frases de paso y semillas TOTP/HOTP. | Cifrados dentro de la bóveda local Stronghold (`vault.snap`) |
| **Sesión** | Una pestaña activa o un panel dividido (terminal SSH, shell local, archivos SFTP o escritorio RDP o VNC). | Activa en memoria; la distribución se puede restaurar sin volver a ejecutar comandos |

<DocsFigure src="/anyterm/files-en.webp" alt="Paneles SSH y SFTP de Edge API" caption="Desde un mismo host puedes abrir terminales SSH, listados de archivos SFTP y escritorios remotos en paralelo dentro de paneles divididos ajustables." :width="2480" :height="1500" eager />

Las capturas de estas guías muestran la interfaz en inglés con hosts de demostración y directorios de ejemplo. Comprueba siempre la cuenta efectiva, la etiqueta de entorno y la dirección en la cabecera de tu ventana antes de modificar archivos o ejecutar comandos.

## Primeros pasos

Empieza instalando el paquete nativo, configurando la bóveda local y verificando tu primer inicio de sesión por SSH.

<DocsCardGrid :cols="2">
  <DocsCard
    title="Instalación"
    description="Instala el DMG universal firmado para macOS, el instalador x64 de Windows o el paquete de Linux, y configura las actualizaciones opcionales."
    href="/es/docs/anyterm/installation"
    icon="download"
  />
  <DocsCard
    title="Primera conexión SSH"
    description="Añade un host, elige autenticación por contraseña, clave, agente u OTP, verifica la huella del servidor y confirma el inicio de sesión."
    href="/es/docs/anyterm/first-ssh-connection"
    icon="terminal"
  />
  <DocsCard
    title="Bóveda de credenciales"
    description="Compara los modos de desbloqueo Standard y Hardened, genera una contraseña maestra y guarda a salvo tu clave de recuperación."
    href="/es/docs/anyterm/credential-vault"
    icon="shield"
  />
  <DocsCard
    title="Hosts y servidores de salto"
    description="Importa configuraciones de OpenSSH o PuTTY, asocia varias cuentas y protocolos a un host, encadena servidores de salto y reenvía puertos."
    href="/es/docs/anyterm/hosts-and-routes"
    icon="server"
  />
</DocsCardGrid>

## Trabajo remoto

Una vez guardados tus hosts y rutas, combina terminales, edición de archivos, escritorios remotos y métricas en directo dentro del mismo espacio de trabajo.

<DocsCardGrid :cols="2">
  <DocsCard
    title="Terminal y tmux"
    description="Inspecciona bloques de salida de comandos, abre shells locales y WSL, personaliza fuentes y reconecta sesiones remotas de tmux verificadas."
    href="/es/docs/anyterm/terminal-and-tmux"
    icon="code"
  />
  <DocsCard
    title="SFTP y edición de archivos"
    description="Explora directorios junto a la terminal SSH, haz clic en rutas de la salida para editar archivos en remoto y evita errores de destino."
    href="/es/docs/anyterm/sftp"
    icon="folder"
  />
  <DocsCard
    title="Escritorio remoto"
    description="Conéctate por RDP o VNC directamente o a través de SSH con fijación de certificados TLS, modo de solo lectura y transferencia de archivos por portapapeles."
    href="/es/docs/anyterm/remote-desktop"
    icon="monitor"
  />
  <DocsCard
    title="Monitorización"
    description="Sigue las tendencias de CPU, memoria, disco y red en una lista de hosts SSH supervisados sin abrir una shell en cada servidor."
    href="/es/docs/anyterm/monitoring"
    icon="zap"
  />
</DocsCardGrid>

## IA y acceso

Las funciones de IA son completamente opcionales. Si las activas, las credenciales permanecen en la bóveda local y cada comando o modificación de archivos queda bajo tu control.

<DocsCardGrid :cols="2">
  <DocsCard
    title="Asistente de IA"
    description="Configura tu propio proveedor de modelos, revisa extractos filtrados de la terminal, compacta el contexto y bloquea patrones inseguros."
    href="/es/docs/anyterm/assistant"
    icon="sparkles"
  />
  <DocsCard
    title="Permisos de MCP"
    description="Conecta Claude Code, Codex o Cursor mediante stdio local, acota los permisos por host, aprueba comandos y toma el control de terminales activas."
    href="/es/docs/anyterm/mcp"
    icon="lock"
  />
  <DocsCard
    title="Solución de problemas"
    description="Diagnostica tiempos de espera agotados, bloqueos de red local en macOS, claves de host cambiadas, bloqueos de la bóveda, desajustes SFTP y errores de MCP."
    href="/es/docs/anyterm/troubleshooting"
    icon="wrench"
  />
</DocsCardGrid>

[Descargar AnyTerm](/es/download#anyterm) · [GitHub](https://github.com/geek-fun/AnyTerm)
