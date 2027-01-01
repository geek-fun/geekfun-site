---
title: "Escritorios remotos RDP y VNC en AnyTerm"
description: "Conéctate a escritorios RDP y VNC directamente o mediante SSH, fija certificados TLS en local, aplica modo estricto de solo lectura, desacopla ventanas y transfiere archivos por RDP."
outline: [2, 3]
---

# Escritorio remoto

AnyTerm ejecuta clientes nativos en Rust para RDP (IronRDP) y VNC directamente dentro de la aplicación de escritorio. Puedes administrar servidores Windows por RDP o pantallas compartidas de macOS y Linux por VNC en la misma barra de pestañas y paneles divididos que tus shells SSH, sin pasarelas externas y sin cuenta de GEEKFUN.

## Protocolos compatibles y seguridad

| Protocolo | Puerto predeterminado | Autenticación y transporte compatibles | Recomendación de seguridad |
| --- | --- | --- | --- |
| **RDP** | `3389` | TLS + autenticación a nivel de red (CredSSP) con usuario o `DOMAIN\user` y contraseña. | La seguridad RDP heredada, el inicio de sesión solo por TLS y la redirección automática de broker están deshabilitados. |
| **VNC** | `5900` | RFB 3.3 / 3.7 / 3.8, VeNCrypt 0.2 (`X509None`, `X509Vnc`), RSA-AES (`RA2`, `RA2r`, 256 bits) y `RSA-AES · Sign-in only` sobre SSH. | VNC clásico carece de cifrado y de certificado verificable; úsalo únicamente mediante una ruta SSH o en una red aislada. |

## Inicia una sesión de escritorio

<DocsSteps>

### Añádelo a un host o abre una conexión rápida

Añade **RDP · Remote desktop** o **VNC · Screen sharing** directamente a una máquina en **Hosts** para guardar su ruta y el vínculo de credenciales, o elige **New session → Remote desktop** para una sesión puntual.

### Elige una ruta directa o tuneliza a través de SSH

Usa acceso directo cuando el puerto de escritorio sea accesible en tu red. Para llegar a un escritorio en bucle local (`127.0.0.1`) de una máquina remota sin exponer el puerto `3389` ni el `5900`, vincula **Route** a una conexión SSH guardada. AnyTerm abre un canal dentro de esa conexión SSH sin crear ningún puerto local a la escucha, y nunca recurre en silencio a una conexión directa si la ruta SSH no está disponible.

<DocsFigure src="/anyterm/desktop-en.webp" :crop="[550, 96, 896, 1037]" alt="Ajustes de conexión rápida para RDP" caption="Configura rutas directas o tunelizadas por SSH, credenciales, resolución inicial y View only antes de conectar." :width="1984" :height="1200" eager />

### Verifica el pin del certificado o de la clave pública

Antes de enviar credenciales sobre TLS o VNC RSA-AES, AnyTerm comprueba en local la huella SHA-256 exacta del certificado hoja o de la clave pública RFB. Compara la huella completa con tu administrador por un canal fiable y pulsa **Trust and connect**. Los pines quedan vinculados al protocolo, la ruta, el destino y el puerto; durante una rotación planificada de certificados, elimina el pin anterior en **Certificates** y verifica el nuevo al reconectar.

</DocsSteps>

## Espacio de trabajo, ventanas y controles de solo lectura

Una vez conectado, usa la barra de herramientas y **Desktop controls** (`⋯`) para trabajar con comodidad en varios monitores y paneles divididos:

- **Captura de teclado**: Haz clic en la pantalla para capturar el teclado, pulsa <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>G</kbd> para liberar el foco o usa **Desktop controls** para enviar <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Delete</kbd>.
- **Escala y pantallas**: Alterna entre **Fit** y **1:1**, desplázate con la herramienta de mano, selecciona un único monitor en **All displays** (o arrastra **Select area…** cuando el servidor no publica la geometría de monitores) y activa o desactiva la pantalla completa con <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Enter</kbd>.
- **Modo estricto View only**: Activa **View only** antes de conectar o cámbialo en directo cuando observes la sesión de otra persona. View only libera las teclas pulsadas y bloquea la entrada de puntero, el portapapeles compartido, la captura de micrófono y la transferencia de archivos en todas las ventanas asociadas a esa sesión.
- **Ventanas desacopladas y Mini window**: Abre **Desktop controls → Move to window** para extraer una ventana independiente, una ventana distinta por cada pantalla remota o una **Mini window** siempre visible encima. Usa **Recover off-screen windows** si desconectas un monitor externo, o pulsa <kbd>⌘</kbd>+<kbd>⇧</kbd>+<kbd>W</kbd> en macOS para cerrar una ventana desacoplada activa sin cortar la sesión.
- **Diagnóstico en directo y accesos del host**: Haz clic en el indicador de latencia de la barra de estado de 24 px para revisar la tasa de entrada, los fotogramas por segundo y el tiempo de ida y vuelta TCP directo. Desde **Desktop controls**, abre SSH, Files o Monitoring en el mismo host guardado sin interrumpir el escritorio activo.

::: warning Rutas SSH compartidas y toma de control local
Si otra persona inicia sesión físicamente en la estación remota, AnyTerm se pausa y deja el control al usuario local hasta que decidas reconectar explícitamente. Del mismo modo, antes de cerrar una pestaña SSH compartida, AnyTerm muestra cada escritorio tunelizado, reenvío de puertos, panel Files y recurso compartido de MCP que depende de ella.
:::

## Audio, pantallas, carpetas y archivos por portapapeles en RDP

Antes de lanzar una sesión RDP, abre **Displays, audio and folders** para habilitar la redirección de dispositivos de forma selectiva:

| Ajuste | Comportamiento | Se guarda en el perfil |
| --- | --- | --- |
| **Play remote audio here** | Reproduce el audio del sistema remoto en tu dispositivo de salida local. | Sí |
| **Use all local monitors in full screen** | Solicita un diseño extendido multimonitor al entrar en pantalla completa con **All displays** seleccionado. | Sí |
| **Share microphone** | Permite que las aplicaciones remotas usen tu micrófono predeterminado con silenciado y reanudación rápidos; se suspende automáticamente cuando la pestaña o ventana pierde el foco. | No |
| **Choose folder** | Monta una carpeta local en `\\tsclient\Shared` con permisos de lectura, escritura y borrado hasta desconectar. Usa una carpeta dedicada únicamente en servidores de confianza. | No |

También puedes intercambiar texto y archivos mediante el portapapeles RDP (según la política de portapapeles del servidor):

- **Portapapeles de texto**: Pulsa **Share text** para sincronización bidireccional de hasta `1 MiB` (Unicode en RDP, Latin-1 en VNC clásico). El intercambio se pausa automáticamente cuando la pestaña pasa a segundo plano y se restablece al desconectar.
- **Enviar archivos o imágenes**: Copia archivos locales, carpetas o una imagen (hasta 512 elementos, `8 GiB` en total o 16.777.216 píxeles en imágenes) y pulsa **Transfer → Send clipboard** (o **Choose files…**), luego pega en la aplicación remota. Pulsa **Stop sharing** al terminar; las ofertas también caducan tras cinco minutos de inactividad o al desconectar.
- **Recibir archivos**: Copia archivos en la máquina remota y pulsa **Files available → Receive files**. AnyTerm los descarga en una carpeta `AnyTerm-` independiente dentro de Descargas y trata los archivos remotos como no confiables hasta que los revises.

## Siguientes pasos

<DocsCardGrid :cols="2">
  <DocsCard
    title="Hosts y servidores de salto"
    description="Asocia conexiones SSH, RDP y VNC al mismo host y gestiona túneles SSH compartidos."
    href="/es/docs/anyterm/hosts-and-routes"
    icon="server"
  />
  <DocsCard
    title="Solución de problemas"
    description="Resuelve cambios de pin de certificado, fallos de autenticación NLA y cortes de túnel SSH."
    href="/es/docs/anyterm/troubleshooting"
    icon="wrench"
  />
</DocsCardGrid>
