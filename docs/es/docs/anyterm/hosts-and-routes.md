---
title: "AnyTerm | Hosts y servidores de salto"
description: "Guarda varias cuentas en un host y define la ruta de cada conexión. Para un servidor privado, consigue primero acceso a la red o a un servidor de salto autorizado."
outline: [2, 3]
---

# Hosts y servidores de salto

Guarda varias cuentas en un host y define la ruta de cada conexión. Para un servidor privado, consigue primero acceso a la red o a un servidor de salto autorizado.

## Importar o añadir conexiones

1. Abre **Hosts → + → Import hosts**. Revisa una exportación JSON de AnyTerm, los alias de OpenSSH o una exportación de PuTTY. Comprueba las direcciones antes de seleccionar entradas.
2. Incluye los servidores de salto que usan tus destinos. Revisa las rutas locales de los archivos de clave y vuelve a vincular las credenciales guardadas. Algunas opciones de OpenSSH requieren revisión manual.
3. Abre la ficha del host por su nombre y añade las demás cuentas o protocolos de escritorio. Asigna nombres según el uso, por ejemplo «Despliegue» o «Soporte de solo lectura».

<DocsFigure src="/anyterm/connections-en.webp" :crop="[480, 205, 1024, 790]" alt="Cuentas y protocolos del host" caption="Una cuenta SSH y una conexión VNC de la misma máquina tienen ajustes independientes." :width="1984" :height="1200" eager />

## Comprobar la ruta

Para un destino privado, selecciona las conexiones SSH guardadas en el orden en que pasarás por ellas. Verifica la identidad de cada servidor. Comprueba la cuenta final y la ruta en Sessions antes de ejecutar comandos.

Un servidor de salto proporciona una ruta. Necesitas permisos de acceso en el destino. Si la pasarela acepta la conexión y el destino la rechaza, comprueba la cuenta final.

## Guías relacionadas

<div class="docs-section-links">

- [Primera conexión SSH](/es/docs/anyterm/first-ssh-connection)
- [Escritorio remoto](/es/docs/anyterm/remote-desktop)

</div>
