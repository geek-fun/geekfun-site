---
title: "Solución de problemas en AnyTerm | SSH, bóveda, escritorio y MCP"
description: "Diagnostica tiempos de espera SSH, bloqueos de Red local en macOS, errores HOST_KEY_CHANGED, bloqueos de la bóveda, desajustes SFTP, recuperación de tmux y problemas del puente MCP."
outline: [2, 3]
---

# Solución de problemas

Cuando falla un flujo remoto, empieza siempre desde el último punto de control que funcionó. El acceso de red, la verificación de claves de host, la autenticación de cuenta, el desbloqueo de la bóveda, la integración de shell y los permisos MCP presentan fallos bien diferenciados.

<DocsFigure src="/anyterm/hosts-en.webp" alt="Tarjetas de hosts guardados con conexiones SSH, RDP y VNC" caption="Comprueba la dirección activa del host, la cuenta, la etiqueta de entorno y la ruta antes de diagnosticar capas más profundas." :width="2480" :height="1500" eager />

## Errores de conexión y autenticación

| Síntoma | Causa probable | Qué comprobar y cómo resolverlo |
| --- | --- | --- |
| **Tiempo de espera agotado / Sin ruta hacia el host** | Dirección o puerto incorrectos, VPN o servidor de salto desconectado, o bloqueo de privacidad de Red local en macOS sobre tráfico LAN. | Comprueba el nombre de host, el puerto (`22` SSH, `3389` RDP, `5900` VNC) y la VPN o el servidor de salto. En macOS 15 o posterior, revisa **Ajustes del Sistema → Privacidad y seguridad → Red local** y verifica que AnyTerm tiene permiso. |
| **Rechazo `HOST_KEY_CHANGED`** | El servidor se reinstaló, la clave de host rotó o el tráfico está siendo interceptado. | Cancela primero. Confirma la nueva huella con el administrador del servidor a través de un canal fiable independiente. Solo tras verificarla, elimina la entrada antigua de ese host en `known_hosts` dentro del directorio de datos de AnyTerm y vuelve a conectar. |
| **Error de autenticación** | Usuario incorrecto, **Keychain** equivocado, frase de paso errónea o falta de respuesta OTP/desafío. | Confirma el nombre de usuario en la conexión. Distingue la frase de paso de una clave privada cifrada de la contraseña de inicio de sesión remota. Si pasas por un servidor de salto, prueba el bastión y el destino final por separado. |
| **Bóveda bloqueada / fallo al desbloquear con el llavero** | El llavero del sistema denegó el acceso automático o se activó el bloqueo por inactividad del modo Hardened. | Abre **Settings → Credential vault** para reintentar el desbloqueo del sistema o introducir tu contraseña maestra. Si olvidaste la contraseña maestra en el mismo dispositivo, usa **Use Recovery Key** con el archivo `.txt` correspondiente mientras `vault.snap` y `vault.meta.json` sigan presentes. |

::: info Ubicación del directorio de datos y de `known_hosts`
AnyTerm guarda `known_hosts`, `anyterm.db`, `vault.snap` y `vault.meta.json` en:
- **macOS**: `~/Library/Application Support/club.geekfun.anyterm/`
- **Windows**: `%APPDATA%\club.geekfun.anyterm\`
- **Linux**: `~/.local/share/club.geekfun.anyterm/`
:::

## Problemas con terminal, SFTP y escritorio remoto

| Síntoma | Causa probable | Qué comprobar y cómo resolverlo |
| --- | --- | --- |
| **La lista Commands de Session activity está vacía** | La shell remota no emite marcas OSC 7/133/633, o una aplicación a pantalla completa o multiplexor las oculta. | Abre **Session activity → Settings** y cambia de **Automatic** a **Bash 4.4+**, **Zsh**, **Fish** o **PowerShell 7+**, luego abre una nueva pestaña SSH normal. Vuelve a **Automatic** si los hooks temporales no-login omiten ajustes de `.bash_profile` o `.zprofile`. |
| **Files muestra otro directorio o avisa al guardar** | La terminal entró en una sesión anidada de `ssh`, `sudo -i` o `docker exec` mientras SFTP permaneció en el host SSH externo. | Revisa la cabecera de Files antes de escribir. Crea un host dedicado con una ruta de salto SSH para la máquina secundaria en lugar de intentar redirigir SFTP desde una shell anidada. |
| **Se perdió una pestaña de terminal tras una desconexión** | Una shell normal terminó al caer el transporte, o el servidor se reinició. | Abre **Session activity → tmux** y pulsa **Refresh** para volver a acoplarte a una sesión de tmux que siga viva. Recuerda que **Restore and connect** recupera la disposición de los paneles e inicia limpias las shells normales sin volver a ejecutar comandos. |
| **RDP/VNC bloqueado por pin de certificado o en pausa** | Rotación planificada del certificado del servidor, cierre de la ruta SSH compartida o inicio de sesión en la consola física. | Ante una rotación planificada, verifica de forma independiente la nueva huella SHA-256, elimina el pin anterior en **Certificates** y vuelve a conectar. Si hubo toma de control desde la consola local, coordínate con el usuario local antes de reconectar. |
| **Caracteres de recuadro, texto CJK o emojis desalineados** | Falta una fuente con parches o un programa remoto antiguo espera anchos Unicode heredados. | Selecciona una fuente monoespaciada Nerd Font o Powerline en **Settings → Terminal settings**, o cambia de clústeres de grafemas Unicode 15 a Unicode 15 sin agrupamiento o a Unicode 6 y abre un panel nuevo. |

## Problemas del Asistente de IA y del puente MCP

| Síntoma | Causa probable | Qué comprobar y cómo resolverlo |
| --- | --- | --- |
| **El cliente MCP no puede conectarse a AnyTerm** | La aplicación de escritorio AnyTerm está cerrada, el puente está desactivado o la ruta a `mcp-serve` es incorrecta. | Mantén AnyTerm abierto, comprueba que **Agents → Client access** esté habilitado y verifica que `command` apunte al ejecutable real instalado con `["mcp-serve"]` como único argumento. |
| **Solicitud de agente rechazada o ignorada** | Falta el permiso del host, la pestaña no está compartida, la bloqueó **Command safety** o **Revoke all access** está activo. | Consulta la cronología de eventos en **Agents → Activity**. Verifica que la capacidad esté autorizada para el host, que la pestaña de destino esté compartida, que la bóveda esté desbloqueada y que el acceso global de agentes no esté pausado. |
| **Una tarea muestra `Outcome unknown`** | El canal SSH se cortó o se ejecutó una cancelación sin poder confirmar el estado final del comando remoto. | Inspecciona manualmente el proceso, el registro o el estado del archivo en el servidor remoto antes de reintentar cualquier comando que modifique el sistema. |

## Cómo informar de un error con seguridad

Si el problema persiste, abre una incidencia en [GitHub Issues](https://github.com/geek-fun/AnyTerm/issues) e incluye:
- Versión de AnyTerm (en **Settings → About**) y sistema operativo
- Tipo de ruta (SSH directo, servidor de salto, shell local/WSL, RDP/VNC directo o tunelizado, MCP)
- Paso exacto donde el comportamiento divergió y el texto del error saneado

Elimina siempre contraseñas, claves privadas, claves de recuperación, tokens API, nombres de host o IP internas reales y registros de terminal sin filtrar antes de publicar.

## Siguientes pasos

<DocsCardGrid :cols="2">
  <DocsCard
    title="Primera conexión SSH"
    description="Repasa cómo crear un host limpiamente, los métodos de autenticación y la verificación de huellas."
    href="/es/docs/anyterm/first-ssh-connection"
    icon="terminal"
  />
  <DocsCard
    title="Bóveda de credenciales"
    description="Revisa las reglas de desbloqueo Standard y Hardened, la verificación de la clave de recuperación y los archivos locales."
    href="/es/docs/anyterm/credential-vault"
    icon="shield"
  />
</DocsCardGrid>
