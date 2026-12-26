---
title: "AnyTerm | SFTP y edición de archivos"
description: "Explora archivos mediante la conexión SSH que ya tienes. Confirma la cuenta y la ruta reales de SFTP antes de subir o guardar un archivo."
outline: [2, 3]
---

# SFTP y edición de archivos

Explora archivos mediante la conexión SSH que ya tienes. Confirma la cuenta y la ruta reales de SFTP antes de subir o guardar un archivo.

## Editar un archivo remoto

1. En una terminal SSH conectada, abre el menú de división y elige **Open Files alongside**. El servidor debe ofrecer el subsistema SFTP.
2. Entra en un directorio que puedas leer. Compara el destino que aparece sobre la lista con el de la terminal. Abre un archivo de texto pequeño en el editor remoto.

<DocsFigure src="/anyterm/files-en.webp" alt="Archivos SFTP de Edge API" caption="Verifica la cuenta sobre la ruta. En el ejemplo, demo está en /srv/edge." :crop="[1208, 154, 1272, 1280]" :width="2480" :height="1500" eager />

3. Modifica un archivo de prueba, guarda los cambios y vuelve a abrirlo para verificarlos. Durante una transferencia, consulta el progreso y los conflictos en **Transfers**.

<DocsFigure src="/anyterm/editor-en.webp" :crop="[420, 130, 1640, 1240]" alt="README.md abierto en el editor remoto" caption="Antes de guardar, verifica la ruta completa y la cuenta en la parte superior del editor." :width="2480" :height="1500" />

## Al cambiar de máquina en la terminal

El seguimiento del directorio depende de las marcas del intérprete. Tras abrir otra conexión SSH dentro de la primera o entrar en un contenedor, Files puede seguir en el servidor original. El indicador de la terminal por sí solo no cambia el destino. Abre otra conexión para el nuevo equipo.

Si otro proceso ha editado el archivo, vuelve a cargarlo y compara las versiones antes de guardar. Si dudas del resultado de una transferencia, comprueba el destino antes de repetirla.

## Guías relacionadas

<div class="docs-section-links">

- [Terminal y tmux](/es/docs/anyterm/terminal-and-tmux)
- [Hosts y servidores de salto](/es/docs/anyterm/hosts-and-routes)

</div>
