---
title: "AnyTerm | Primera conexión SSH"
description: "Conéctate a una máquina que administres. Pide a su responsable la dirección, el puerto SSH, el usuario y la huella de la clave del servidor."
outline: [2, 3]
---

# Primera conexión SSH

Conéctate a una máquina que administres. Pide a su responsable la dirección, el puerto SSH, el usuario y la huella de la clave del servidor.

## Abrir una terminal

1. En **Hosts**, pulsa **+**. Usa un nombre reconocible, como Edge API, e introduce la dirección real. Las direcciones de la guía están reservadas para ejemplos.
2. Añade **SSH**. Indica el puerto asignado (normalmente 22) y el usuario. Elige una contraseña, una clave guardada, un archivo de clave privada local o un agente SSH que acepte el servidor. Guarda el host.
3. Selecciona **SSH** en la ficha del host. Compara la huella completa con la que recibiste por un canal de confianza antes de aceptarla. Si difieren, cancela la conexión.

<DocsFigure src="/anyterm/setup-en.webp" :crop="[606, 140, 1268, 1220]" alt="Configuración SSH de Edge API" caption="Introduce tu dirección y tu nombre de usuario. El puerto predeterminado de SSH es el 22." :width="2480" :height="1500" eager />

## Comprobar el destino

En un servidor de tipo Unix, ejecuta estos comandos de solo lectura. Comprueba que el nombre de usuario, el equipo y el directorio de trabajo coincidan con los esperados.

```sh
whoami
hostname
pwd
```

<DocsFigure src="/anyterm/identity-en.webp" :crop="[360, 0, 1070, 630]" alt="Comprobación de la cuenta y la carpeta remotas" caption="En el ejemplo, demo ha iniciado sesión en edge y está en /srv/edge." :width="2480" :height="1500" />

Si aparece otro usuario, desconéctate y elige la cuenta correcta en la ficha del host. El inicio de sesión solo confirma las credenciales que has usado.

## Guías relacionadas

<div class="docs-section-links">

- [Hosts y servidores de salto](/es/docs/anyterm/hosts-and-routes)
- [SFTP y edición de archivos](/es/docs/anyterm/sftp)

</div>
