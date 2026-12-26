---
title: "AnyTerm | Documentación"
description: "AnyTerm reúne terminales SSH, archivos SFTP y escritorios remotos en una ventana para macOS, Windows y Linux. Necesitas un servidor y una cuenta que tengas permiso para usar."
outline: [2, 3]
---

# AnyTerm Documentación

AnyTerm reúne terminales SSH, archivos SFTP y escritorios remotos en una ventana para macOS, Windows y Linux. Necesitas un servidor y una cuenta que tengas permiso para usar.

Un host representa una máquina. Añade una conexión por cada cuenta o protocolo. Cada terminal, vista de archivos o escritorio que abras desde una conexión es una sesión.

<div class="docs-section-links">

- [Instalación](/es/docs/anyterm/installation)
- [Primera conexión SSH](/es/docs/anyterm/first-ssh-connection)
- [Bóveda de credenciales](/es/docs/anyterm/credential-vault)

</div>

<DocsFigure src="/anyterm/files-en.webp" alt="Paneles SSH y SFTP de Edge API" caption="El panel SFTP muestra el destino real y el contenido de /srv/edge junto a la terminal." :width="2480" :height="1500" eager />

Las imágenes muestran la interfaz en inglés con datos de ejemplo. Comprueba la cuenta, el entorno y la dirección en tu propia ventana antes de hacer cambios.

## Primeros pasos

- **[Instalación](/es/docs/anyterm/installation)** — Elige el instalador para tu equipo y abre AnyTerm por primera vez. Puedes conectarte a un servidor sin crear una cuenta de GEEKFUN.
- **[Primera conexión SSH](/es/docs/anyterm/first-ssh-connection)** — Conéctate a una máquina que administres. Pide a su responsable la dirección, el puerto SSH, el usuario y la huella de la clave del servidor.
- **[Bóveda de credenciales](/es/docs/anyterm/credential-vault)** — Elige cómo desbloquear las contraseñas, las claves privadas y las semillas de códigos de un solo uso. La bóveda cifrada se guarda en este dispositivo.
- **[Hosts y servidores de salto](/es/docs/anyterm/hosts-and-routes)** — Guarda varias cuentas en un host y define la ruta de cada conexión. Para un servidor privado, consigue primero acceso a la red o a un servidor de salto autorizado.

## Trabajo remoto

- **[Terminal y tmux](/es/docs/anyterm/terminal-and-tmux)** — Usa las marcas del intérprete para revisar comandos fallidos. Si prevés cortes de conexión, ejecuta las tareas interactivas largas en una sesión remota de tmux.
- **[SFTP y edición de archivos](/es/docs/anyterm/sftp)** — Explora archivos mediante la conexión SSH que ya tienes. Confirma la cuenta y la ruta reales de SFTP antes de subir o guardar un archivo.
- **[Escritorio remoto](/es/docs/anyterm/remote-desktop)** — Conéctate a un servicio RDP o VNC existente. Elige RDP para una sesión de Windows o VNC para ver una pantalla compartida compatible.
- **[Monitorización](/es/docs/anyterm/monitoring)** — Compara la carga de varios hosts SSH y examina una máquina sin abrir una terminal interactiva en cada servidor.

## IA y acceso

- **[Asistente de IA](/es/docs/anyterm/assistant)** — Consulta al asistente sobre un problema en la terminal y elige qué información enviar al proveedor del modelo.
- **[Permisos de MCP](/es/docs/anyterm/mcp)** — Da acceso a un agente de programación externo a un host de prueba mediante el puente MCP local. El acceso al host y la lectura de la salida de la terminal se autorizan por separado.
- **[Solución de problemas](/es/docs/anyterm/troubleshooting)** — Empieza por el último paso que funcionó. El acceso a la red, la autenticación y el inicio de la terminal se comprueban por separado.

[Descargar AnyTerm](/es/download#anyterm) · [GitHub](https://github.com/geek-fun/AnyTerm)
