---
title: "Hosts, rutas de salto y reenvío de puertos en AnyTerm"
description: "Organiza varias cuentas y protocolos en un solo host, importa configuraciones de OpenSSH o PuTTY con seguridad, encadena servidores de salto SSH y configura el reenvío de puertos."
outline: [2, 3]
---

# Hosts y servidores de salto

La mayoría de las máquinas de producción requieren más de una vía de entrada: un usuario de diagnóstico de solo lectura, una cuenta de despliegue, un canal SFTP o un escritorio VNC/RDP. En AnyTerm guardas cada máquina física o virtual una sola vez como **Host** y le asocias conexiones independientes de **SSH**, **RDP** y **VNC**.

Hacer clic en el nombre de una tarjeta de host abre sus detalles sin conectarse. Los botones de protocolo de la tarjeta permiten abrir SSH, RDP o VNC directamente, o elegir entre varias cuentas y sesiones ya abiertas cuando un protocolo tiene más de una entrada.

<DocsFigure src="/anyterm/connections-en.webp" :crop="[480, 205, 1024, 790]" alt="Ajustes de cuentas y protocolos de un host" caption="Una sola ficha de host puede agrupar varias cuentas SSH junto a conexiones RDP o VNC, cada una con credenciales y rutas independientes." :width="1984" :height="1200" eager />

## Importa hosts existentes con seguridad

En lugar de volver a escribir todo tu inventario, abre **Hosts → + → Import hosts** para revisar una vista previa antes de añadir nada:

| Origen | Qué importa AnyTerm | Qué permanece intacto |
| --- | --- | --- |
| **JSON de AnyTerm (v1 o v2 unificado)** | Hosts, conexiones, etiquetas de sistema operativo, grupos, etiquetas, marcadores y rutas de salto. | Las credenciales permanecen en la máquina de origen; vuelve a vincular los **Keychains** tras importar. |
| **OpenSSH (`~/.ssh/config`)** | Alias con nombre, dirección, usuario, puerto, primera ruta de identidad válida, intervalo keepalive y archivos `Include` estáticos. | Nunca modifica `~/.ssh/config`. Omite comandos en línea y asignaciones de entorno que puedan contener secretos. |
| **PuTTY (Registro de Windows o `.reg`)** | Nombres de host de sesiones guardadas, puertos, usuarios y ajustes de ruta. | Las claves privadas y contraseñas deben vincularse a **Keychains** locales o a rutas de clave verificadas. |

Si importas una configuración grande, filtra la vista previa y usa **Select all matches** para añadir los resultados filtrados sin perder las selecciones previas. Asegúrate de incluir los bastiones o servidores de salto a los que hagan referencia los destinos elegidos y revisa las directivas de OpenSSH no compatibles que aparezcan como notas de texto.

## Organiza varias cuentas y protocolos

Abre cualquier host guardado haciendo clic en su nombre y añade conexiones adicionales para esa máquina:

1. **Separa niveles de privilegio**: Mantén una cuenta SSH de solo lectura y una cuenta de despliegue en la misma tarjeta de host, bien diferenciadas por propósito y entorno (por ejemplo `production` frente a `staging`).
2. **Reutiliza Keychains con nombre**: Guarda una sola vez claves SSH, contraseñas o semillas OTP compartidas en **Keychains** y vincula las conexiones a ellos. Al actualizar el secreto en **Keychains**, todas las conexiones vinculadas se actualizan automáticamente.
3. **Busca por sistema y etiquetas**: El buscador de **Hosts** filtra por nombres de host, direcciones, sistemas operativos detectados y etiquetas, incluidas las etiquetas agrupadas tras un contador.

## Encadena servidores de salto SSH

Para llegar a un servidor en una red privada sin exponerlo a Internet, configura su conexión SSH para enrutar el tráfico a través de uno o varios servidores de salto SSH guardados:

1. Guarda y prueba primero tu bastión o servidor de salto para dejar verificada su huella de clave de host.
2. En los ajustes SSH del destino privado, selecciona las conexiones SSH guardadas en el orden exacto de salto.
3. Conéctate y revisa la cabecera de la sesión o **Connection details** para comprobar la ruta ordenada y la cuenta final antes de ejecutar comandos.

::: info Acceso de salto frente a inicio de sesión final
Un servidor de salto solo aporta transporte de red hasta el siguiente nodo; no concede permisos de autenticación en el servidor de destino. Si el bastión conecta sin problemas pero el destino rechaza el acceso, revisa por separado el usuario, la clave autorizada o el requisito de OTP de la cuenta final.
:::

## Configura el reenvío de puertos SSH

AnyTerm admite reglas de reenvío de puertos SSH directamente en las conexiones SSH guardadas, de modo que puedas acceder a servicios internos remotos (como un panel de administración, un endpoint de Prometheus o un puerto interno de base de datos) a través de un canal SSH autenticado sin abrir un comando aparte en la terminal.

Antes de cerrar una sesión SSH compartida que mantiene reenvíos de puertos activos, escritorios remotos tunelizados, paneles SFTP o recursos compartidos de MCP, AnyTerm te avisa y enumera todas las sesiones dependientes para evitar cortar túneles en uso por accidente.

## Exporta y comparte estructuras de hosts

Usa **Export hosts** para generar un inventario JSON unificado con metadatos de hosts, conexiones por protocolo, grupos, etiquetas y rutas de salto. Como nunca se escriben contraseñas, claves privadas ni semillas OTP en el archivo exportado, puedes trasladar con seguridad las definiciones a otro equipo o compartir inventarios de servidores con tu equipo y vincular después los **Keychains** locales y comprobar las rutas de claves en la máquina de destino.

## Siguientes pasos

<DocsCardGrid :cols="2">
  <DocsCard
    title="Terminal, shells locales y tmux"
    description="Combina pestañas SSH remotas con shells locales, paneles divididos mixtos y sesiones de tmux resistentes a cortes."
    href="/es/docs/anyterm/terminal-and-tmux"
    icon="terminal"
  />
  <DocsCard
    title="Escritorio remoto (RDP y VNC)"
    description="Tuneliza escritorios VNC o RDP mediante una conexión SSH guardada sin abrir ningún puerto local a la escucha."
    href="/es/docs/anyterm/remote-desktop"
    icon="monitor"
  />
</DocsCardGrid>
