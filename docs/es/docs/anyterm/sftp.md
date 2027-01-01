---
title: "Explorador SFTP y editor remoto en AnyTerm"
description: "Explora directorios remotos junto a una terminal SSH, edita archivos con comprobación de conflictos, transfiere ficheros directamente y evita desajustes de destino."
outline: [2, 3]
---

# SFTP y edición de archivos

AnyTerm abre un espacio de trabajo SFTP directamente sobre tu conexión SSH autenticada, permitiéndote inspeccionar registros, editar configuraciones de servicios y transferir archivos junto a tu shell activa sin configurar un cliente FTP aparte.

## Explora y edita un archivo remoto

<DocsSteps>

### Abre Files junto a tu terminal SSH

Desde una pestaña SSH conectada, abre el menú de división y selecciona **Open Files alongside** (también puedes abrir Files desde la tarjeta del host o desde **Desktop controls** en un escritorio remoto). El servidor remoto debe tener habilitado el subsistema SFTP.

### Confirma la cabecera de destino y navega

Revisa la cuenta efectiva, el destino y la ruta mostrados sobre el listado de directorios antes de leer o modificar archivos. Con la integración de shell activa, Files puede seguir automáticamente los cambios de directorio de tu panel SSH emparejado, y hacer clic en una ruta Unix en la salida de la terminal (como `/tmp/build.log` o `./src/main.rs:21`) la abre directamente en el editor remoto.

<DocsFigure src="/anyterm/files-en.webp" alt="Lista de archivos SFTP en Edge API" caption="La cabecera de Files muestra siempre la cuenta SFTP real y el directorio activo junto a tu panel de terminal." :crop="[1208, 154, 1272, 1280]" :width="2480" :height="1500" eager />

### Edita, guarda y controla las transferencias

Haz clic en cualquier archivo de texto para abrirlo en el editor remoto integrado, aplica tu cambio y guarda. Vuelve a abrir o inspecciona el archivo desde tu shell para confirmar el resultado. Para subidas y descargas, abre **Transfers** para seguir el progreso, cancelar tareas activas o resolver conflictos de nombre.

<DocsFigure src="/anyterm/editor-en.webp" :crop="[420, 130, 1640, 1240]" alt="Edición de README.md en Edge API" caption="Verifica la ruta remota completa y la cuenta en la parte superior del editor antes de guardar cambios." :width="2480" :height="1500" />

</DocsSteps>

También puedes desactivar el seguimiento automático de directorios en **Session activity → Settings** si prefieres mantener Files fijado en una carpeta de registros o configuración mientras te desplazas libremente por la shell.

## Seguridad de destino cuando tu shell cambia de contexto

Como SFTP funciona siempre sobre la conexión SSH externa, la shell y el panel SFTP pueden apuntar a sitios distintos si saltas a otra máquina o contenedor dentro de la terminal:

- **SSH anidado, `sudo -i` o `docker exec`**: Iniciar una sesión anidada o entrar en un contenedor cambia lo que muestra tu prompt, pero el canal SFTP sigue apuntando al host SSH y a la cuenta de inicio de sesión originales.
- **Protección automática ante desajustes**: Cuando la integración de shell informa de un destino no verificado o contradictorio, AnyTerm pausa el seguimiento automático de directorios y te avisa antes de escribir, evitando que subas o sobrescribas un archivo en el host equivocado.
- **Abrir el destino correcto**: Para editar archivos dentro de un servidor secundario, guárdalo como un host propio con una ruta de salto SSH en lugar de intentar redirigir SFTP a través de una shell anidada.

::: warning Gestiona con cuidado las ediciones remotas simultáneas
Si otro operador o proceso modifica un archivo en el servidor mientras lo tienes abierto, recárgalo y compara ambas versiones antes de guardar para no sobrescribir sus cambios. Tras una transferencia interrumpida con resultado incierto, comprueba el tamaño y el contenido del archivo remoto antes de reintentarla.
:::

## Siguientes pasos

<DocsCardGrid :cols="2">
  <DocsCard
    title="Terminal y tmux"
    description="Activa las marcas de shell para que Files siga tus directorios y las rutas clicables de la terminal se abran al instante."
    href="/es/docs/anyterm/terminal-and-tmux"
    icon="terminal"
  />
  <DocsCard
    title="Hosts y servidores de salto"
    description="Configura rutas explícitas de salto SSH cuando necesites acceso SFTP a hosts en redes privadas."
    href="/es/docs/anyterm/hosts-and-routes"
    icon="server"
  />
</DocsCardGrid>
