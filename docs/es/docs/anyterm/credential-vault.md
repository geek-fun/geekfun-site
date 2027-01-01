---
title: "Bóveda local de credenciales y recuperación en AnyTerm"
description: "Configura los modos de desbloqueo Standard o Hardened, gestiona contraseñas maestras y claves de recuperación y conoce cómo AnyTerm guarda secretos en local con Stronghold."
outline: [2, 3]
---

# Bóveda de credenciales

AnyTerm almacena contraseñas guardadas, claves privadas SSH, frases de paso, semillas de códigos de un solo uso y claves API de proveedores de IA dentro de una bóveda local cifrada basada en Stronghold. Los metadatos de conexión se guardan por separado en SQLite y conservan referencias en lugar de copias de los secretos, de modo que al actualizar un **Keychain** se actualizan automáticamente todas las conexiones que apuntan a él.

Configurar la bóveda, elegir una contraseña maestra y generar una clave de recuperación no requiere cuenta ni suscripción de GEEKFUN.

## Modos de desbloqueo Standard vs. Hardened

Elige el modo que mejor se ajuste a tu equilibrio entre comodidad y política de bloqueo del equipo:

| Modo | Al abrir la aplicación | Al bloquear la pantalla o tras 5 minutos sin usar credenciales |
| --- | --- | --- |
| **Standard** | Intenta usar una vez el llavero del sistema operativo para desbloquear automáticamente. El sistema puede pedirte autorización de acceso. | Permanece desbloqueada por defecto; puedes activar el bloqueo automático igualmente en **Settings**. |
| **Hardened** | Solicita la contraseña maestra cada vez que se inicia AnyTerm. | Se bloquea automáticamente; debes volver a introducir la contraseña maestra para desbloquearla. |

<DocsFigure src="/anyterm/vault-en.webp" :crop="[568, 173, 848, 854]" alt="Opciones de desbloqueo Standard y Hardened" caption="Ambos modos requieren una contraseña maestra al crear una bóveda nueva. Puedes revisar o cambiar el modo más adelante en Settings." :width="1984" :height="1200" eager />

Una vez bloqueada la bóveda durante el uso, el desbloqueo automático con el llavero del sistema no vuelve a dispararse solo. Ni las conexiones, ni el Asistente de IA ni los clientes MCP locales pueden desbloquear una bóveda bloqueada en segundo plano.

## Configura una bóveda nueva

<DocsSteps>

### Crea o genera una contraseña maestra

Toda bóveda nueva requiere una contraseña maestra de entre 12 caracteres y 1.024 bytes UTF-8. Puedes escribir una propia o dejar el campo vacío y pulsar **Generate master password**. Guarda la contraseña generada (incluidos los guiones) en un gestor de contraseñas antes de confirmar, porque AnyTerm solo la muestra durante la configuración inicial.

### Descarga la clave de recuperación

Tras crear la bóveda, pulsa **Download Recovery Key** y guarda el archivo `.txt` en una ubicación privada separada del directorio de datos de la bóveda. También puedes generar una clave más adelante mientras la bóveda esté desbloqueada.

### Revisa o cambia el modo en cualquier momento

Abre **Settings → Credential vault** para consultar el modo activo, el estado de bloqueo, la configuración de bloqueo automático y el estado de la contraseña maestra. Pulsa **Change mode** para alternar entre Standard y Hardened. Al pasar a Standard se conserva tu contraseña maestra como respaldo y se desactiva el bloqueo automático salvo que vuelvas a habilitarlo.

</DocsSteps>

## Estado de la clave de recuperación y recuperación en el dispositivo

Una clave de recuperación desbloquea una bóveda cifrada **existente** en el mismo dispositivo si olvidas tu contraseña maestra. No contiene tus secretos guardados ni permite restaurar archivos eliminados.

| Estado en Settings | Significado y acción recomendada |
| --- | --- |
| **Not downloaded** | Todavía no existe ninguna clave de recuperación para esta bóveda. Descarga una mientras la bóveda esté desbloqueada. |
| **Downloaded** | AnyTerm guardó un archivo de clave en este dispositivo en la fecha y hora indicadas. No rastrea si después moviste o borraste ese archivo. |
| **Configured** | Hay una clave de recuperación registrada, pero este dispositivo no conserva fecha de descarga. Usa **Verify file** para confirmar que tu copia coincide. |

- **Verify file** comprueba tu archivo `.txt` frente a la bóveda activa sin modificar tu contraseña, modo ni clave.
- **Replace key** emite una clave totalmente nueva si perdiste el archivo anterior mientras la bóveda sigue desbloqueada. El nuevo archivo debe guardarse correctamente antes de invalidar la clave anterior.
- **Use Recovery Key** (con la bóveda bloqueada) te permite establecer una nueva contraseña maestra usando el archivo `.txt` correspondiente y cambia el dispositivo al modo Hardened.

::: warning Trata la clave de recuperación como un secreto maestro
Cualquier persona que tenga a la vez el archivo `.txt` de la clave de recuperación y los archivos locales de la bóveda correspondiente (`vault.snap` y `vault.meta.json`) podrá descifrar las credenciales guardadas. Almacena la clave de recuperación separada de la copia de seguridad del equipo y del directorio de la bóveda.
:::

## Archivos locales y cambio de dispositivo

AnyTerm gestiona cuatro archivos de forma conjunta en su directorio de datos de aplicación (`~/Library/Application Support/club.geekfun.anyterm/` en macOS, `%APPDATA%\club.geekfun.anyterm\` en Windows y `~/.local/share/club.geekfun.anyterm/` en Linux):

| Archivo | Función |
| --- | --- |
| `anyterm.db` | Base de datos SQLite con hosts, conexiones, rutas, etiquetas y referencias a credenciales |
| `vault.snap` | Instantánea cifrada de Stronghold que almacena los secretos guardados |
| `vault.meta.json` | Identidad de la bóveda, ranuras de claves envueltas para cada método de desbloqueo y estado atómico de recuperación |
| `vault.lock` | Bloqueo de exclusión que evita escrituras simultáneas |

Nunca edites estos archivos manualmente y mantén siempre juntos `vault.snap` y `vault.meta.json`.

Cuando te traslades a otro equipo, **Export hosts** genera un archivo JSON unificado con la configuración de hosts, etiquetas, grupos, identificadores de sistema operativo y rutas de salto, excluyendo deliberadamente contraseñas, claves privadas y semillas OTP. Asegúrate de conservar acceso a tus credenciales originales antes de formatear un equipo antiguo, ya que iniciar sesión en una cuenta no puede recuperar datos locales perdidos de la bóveda.

## Siguientes pasos

<DocsCardGrid :cols="2">
  <DocsCard
    title="Hosts y servidores de salto"
    description="Importa configuraciones de OpenSSH o PuTTY y vincula Keychains guardados por protocolo."
    href="/es/docs/anyterm/hosts-and-routes"
    icon="server"
  />
  <DocsCard
    title="Solución de problemas"
    description="Resuelve fallos de desbloqueo con el llavero del sistema, avisos de bóveda bloqueada y errores de autenticación."
    href="/es/docs/anyterm/troubleshooting"
    icon="wrench"
  />
</DocsCardGrid>
