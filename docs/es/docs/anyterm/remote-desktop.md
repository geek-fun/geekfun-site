---
title: "AnyTerm | Escritorio remoto"
description: "Conéctate a un servicio RDP o VNC existente. Elige RDP para una sesión de Windows o VNC para ver una pantalla compartida compatible."
outline: [2, 3]
---

# Escritorio remoto

Conéctate a un servicio RDP o VNC existente. Elige RDP para una sesión de Windows o VNC para ver una pantalla compartida compatible.

## Iniciar un escritorio remoto

1. En **Sessions**, elige **+ → Remote desktop** para conectarte una sola vez. Para conservar los ajustes, añade el protocolo a la ficha del host.
2. RDP suele usar el puerto 3389 y requiere TLS y autenticación a nivel de red. VNC suele usar el 5900. Confirma con el administrador el puerto y el modo de seguridad.
3. Elige acceso directo o una ruta SSH guardada hacia un servicio en la dirección de bucle local del host SSH. Verifica la huella del certificado por un canal fiable. Usa VNC clásico solo a través de SSH o en una red aislada.

<DocsFigure src="/anyterm/desktop-en.webp" :crop="[550, 96, 896, 1037]" alt="Ajustes de conexión rápida por RDP" caption="El formulario de conexión rápida muestra la ruta, la cuenta RDP, la resolución y el modo de solo lectura." :width="1984" :height="1200" eager />

## Compartir el control

Empieza en **View only** para observar sin tomar el control. Cuando esté permitido, haz clic en la pantalla para capturar el teclado. Pulsa Ctrl + Alt + G para liberarlo.

Si alguien toma el control en el equipo físico, coordínate con esa persona antes de reconectar. Al desconectar una ruta SSH compartida se interrumpen los escritorios que la usan.

## Guías relacionadas

<div class="docs-section-links">

- [Hosts y servidores de salto](/es/docs/anyterm/hosts-and-routes)
- [Solución de problemas](/es/docs/anyterm/troubleshooting)

</div>
