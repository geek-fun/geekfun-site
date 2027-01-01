---
title: "Instalar AnyTerm en macOS, Windows o Linux"
description: "Descarga e instala AnyTerm en macOS, Windows x64 o Linux x86-64, completa la configuración inicial de la bóveda y conoce cómo funcionan las actualizaciones firmadas opcionales."
outline: [2, 3]
---

# Instalación

AnyTerm se distribuye como una aplicación de escritorio nativa y ligera creada con Rust y Tauri, sin incluir un entorno Chromium empaquetado. Todas las funciones están disponibles tras la instalación sin crear una cuenta de GEEKFUN ni introducir ninguna clave de licencia.

## Paquetes por plataforma

Descarga los paquetes de escritorio verificados desde la [página de descargas de GEEKFUN](/es/download#anyterm) o desde [GitHub Releases](https://github.com/geek-fun/AnyTerm/releases).

| Sistema operativo | Arquitectura | Formato del paquete | Firma y notas |
| --- | --- | --- | --- |
| <DocsPlatform name="macos" /> | Universal (`arm64` + `x86_64`) | `.dmg` | Firmado con Developer ID y notarizado; compatible con Apple Silicon y Mac Intel |
| <DocsPlatform name="windows" /> | `x86_64` (64 bits) | `.exe` (NSIS) / `.msi` | Elige un solo formato de instalador para cada versión; Windows 10/11 con WebView2 |
| <DocsPlatform name="linux" /> | `x86_64` (64 bits) | `.deb`, `.rpm`, `.AppImage` | Debian/Ubuntu, Fedora/RHEL o AppImage portátil con el WebKitGTK del sistema |

## Instalación por plataforma

### macOS

<DocsSteps>

### Abre la imagen de disco universal

Haz doble clic en `AnyTerm_*_universal.dmg` desde el Finder.

### Arrastra AnyTerm a Aplicaciones

Mueve **AnyTerm** a la carpeta **Aplicaciones** para que la indexación de Spotlight, los permisos de Red local y las actualizaciones opcionales apunten a una ruta estable.

### Abre la app y confirma el acceso a la red local

Inicia **AnyTerm** desde **Aplicaciones**. El paquete oficial está firmado con Developer ID y notarizado por Apple. En macOS 15 o posterior, si te conectas a servidores en una red local privada o laboratorio doméstico, permite el acceso a la red local cuando macOS lo solicite (o actívalo más adelante en **Ajustes del Sistema → Privacidad y seguridad → Red local**).

</DocsSteps>

### Windows

1. Descarga el instalador `.exe` (recomendado para instalaciones de escritorio de un solo usuario) o el paquete `.msi` (para despliegues administrados de Windows).
2. Ejecuta el instalador y sigue las indicaciones del asistente. Mantén siempre el mismo formato de instalador al actualizar para evitar entradas duplicadas.
3. Abre **AnyTerm** desde el menú Inicio. Si tienes distribuciones de Windows WSL instaladas en el equipo, AnyTerm las detecta automáticamente para abrirlas en pestañas de terminal local.

### Linux

Elige el formato de paquete de tu distribución y sustituye el comodín por el archivo que has descargado:

::: code-group

```bash [Debian / Ubuntu (.deb)]
sudo apt install ./AnyTerm_*_amd64.deb
```

```bash [Fedora / RHEL (.rpm)]
sudo dnf install ./AnyTerm-*.x86_64.rpm
```

```bash [AppImage (portátil)]
chmod +x ./AnyTerm_*_amd64.AppImage
./AnyTerm_*_amd64.AppImage
```

:::

Los paquetes `.deb` y `.rpm` registran automáticamente un acceso directo en el lanzador de aplicaciones del sistema.

## Primer inicio

La primera vez que abres AnyTerm, el asistente te guía para crear la bóveda local cifrada de credenciales antes de guardar cualquier secreto de tus servidores.

<DocsFigure src="/anyterm/vault-en.webp" :crop="[568, 173, 848, 854]" alt="Opciones de desbloqueo Standard y Hardened" caption="Elige el modo Standard para desbloquear mediante el llavero del sistema o el modo Hardened para pedir la contraseña maestra en cada inicio." :width="1984" :height="1200" eager />

<DocsSteps>

### Elige un modo de desbloqueo para la bóveda

Selecciona **Standard** para desbloquear automáticamente mediante el llavero del sistema operativo al iniciar, o **Hardened** para exigir tu contraseña maestra en cada inicio y tras el bloqueo por inactividad. Ambos modos requieren definir o generar una contraseña maestra y descargar aparte una clave de recuperación.

### Importa hosts existentes o añade uno a mano

Abre **Hosts**. Si ya mantienes alias SSH en `~/.ssh/config`, sesiones de PuTTY o una exportación de AnyTerm, pulsa **+ → Import hosts** para previsualizarlos sin modificar `~/.ssh/config`. Si prefieres empezar desde cero, pulsa **+** para crear tu primer host manualmente.

### Elige el tema y el idioma

Abre **Settings** para alternar entre tema claro, oscuro o del sistema, y entre inglés y chino simplificado.

</DocsSteps>

## Actualizaciones firmadas opcionales

AnyTerm no ejecuta comprobaciones silenciosas de actualizaciones en segundo plano por defecto. Cuando quieras comprobar si hay una nueva versión de escritorio, abre **Settings → About** y activa la comprobación voluntaria. El actualizador verifica los metadatos firmados de la publicación (`latest.json` y firmas `.sig` de GitHub Releases) antes de instalar nada.

::: tip Ubicación del directorio de datos
AnyTerm guarda su base de datos local (`anyterm.db`), la bóveda cifrada (`vault.snap`, `vault.meta.json`) y el archivo `known_hosts` dentro del directorio de datos de aplicaciones de tu sistema operativo:
- **macOS**: `~/Library/Application Support/club.geekfun.anyterm/`
- **Windows**: `%APPDATA%\club.geekfun.anyterm\`
- **Linux**: `~/.local/share/club.geekfun.anyterm/`
:::

## Siguientes pasos

<DocsCardGrid :cols="2">
  <DocsCard
    title="Configura la bóveda de credenciales"
    description="Compara las garantías de seguridad de Standard y Hardened, la contraseña maestra y la verificación de la clave de recuperación."
    href="/es/docs/anyterm/credential-vault"
    icon="shield"
  />
  <DocsCard
    title="Abre tu primera conexión SSH"
    description="Configura la autenticación SSH, verifica la huella del host y confirma tu inicio de sesión remoto."
    href="/es/docs/anyterm/first-ssh-connection"
    icon="terminal"
  />
</DocsCardGrid>
