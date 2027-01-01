---
title: "Primera conexión SSH en AnyTerm"
description: "Crea un host, elige autenticación por contraseña, clave SSH, ssh-agent u OTP, verifica la huella de clave del servidor y confirma el acceso remoto."
outline: [2, 3]
---

# Primera conexión SSH

Una vez instalado AnyTerm y desbloqueada tu bóveda local, puedes abrir una shell PTY interactiva real en cualquier servidor al que tengas permiso de acceso. Ten a mano la dirección del host, el puerto SSH, el usuario, las credenciales y la huella de clave del servidor facilitados por tu administrador o consola cloud.

## Añade un host y abre una shell

<DocsSteps>

### Crea la ficha del host

En **Hosts**, pulsa **`+`** para añadir una máquina. Asigna un nombre fácil de identificar (por ejemplo `Edge API`), añade de forma opcional una etiqueta de entorno o etiquetas libres e introduce el nombre de host o la dirección IP real. Las direcciones visibles en las capturas son valores reservados de demostración.

### Añade una conexión SSH y su método de autenticación

Agrega una conexión **SSH**, indica el puerto (el predeterminado es `22`) e introduce el nombre de usuario. Selecciona el método de autenticación que espera el servidor, prueba o guarda el host y vuelve a **Hosts**.

<DocsFigure src="/anyterm/setup-en.webp" :crop="[606, 140, 1268, 1220]" alt="Ajustes SSH de Edge API" caption="Introduce la dirección del host, el puerto, el usuario y el método de autenticación. El puerto predeterminado de SSH es el 22." :width="2480" :height="1500" eager />

### Verifica la huella de la clave del host

Pulsa **SSH** en la tarjeta del host. En la primera conexión a un servidor, AnyTerm se detiene antes de enviar credenciales y muestra la huella de clave del host (confianza en el primer uso). Compara la huella completa con tu registro de confianza y acéptala solo si coincide exactamente. Si difiere, cancela de inmediato.

</DocsSteps>

Una vez aceptada una clave de host, AnyTerm la registra en `known_hosts` dentro de su directorio local de datos. En conexiones posteriores, AnyTerm rechazará la conexión con `HOST_KEY_CHANGED` si el servidor presenta una clave distinta, protegiéndote frente a interceptaciones silenciosas o tráfico redirigido.

## Métodos de autenticación SSH compatibles

Puedes cambiar o combinar métodos de autenticación en cada conexión SSH sin duplicar la ficha del host:

| Método | Cómo funciona | Cuándo usarlo |
| --- | --- | --- |
| **Contraseña** | Usa una contraseña guardada en un **Keychain** con nombre o introducida al conectar. | Configuración rápida o hosts donde el acceso por contraseña es obligatorio |
| **Clave SSH guardada** | Almacena una clave privada importada dentro de la bóveda local cifrada de AnyTerm. | Mantener claves centralizadas en la bóveda para actualizarlas desde un solo lugar |
| **Archivo de clave privada** | Lee directamente desde el disco un archivo OpenSSH o PEM existente. Solicita la frase de paso salvo que una frase guardada la desbloquee. | Mantener en su sitio los archivos `~/.ssh/id_*` existentes |
| **Agente SSH** | Se conecta al agente del sistema o a un socket o canal con nombre personalizado. Lista las identidades públicas para escoger una clave concreta o deja que AnyTerm pruebe las disponibles sin exportar la clave privada. | Llaves de hardware, YubiKeys, agente SSH de 1Password o `ssh-agent` corporativo |
| **Keyboard-interactive y OTP** | Muestra juntas todas las rondas de desafío del servidor. Combínalo con una semilla Base32 guardada (TOTP SHA-1 de 6 dígitos con periodo de 30 segundos o HOTP con contador configurable) y pulsa **Use saved code**. | Bastiones y servidores de producción que exigen códigos 2FA/MFA |

## Verifica el destino remoto

Nada más conectarte, ejecuta tres comandos de solo lectura en servidores tipo Unix para confirmar con exactitud el usuario, la máquina y el directorio de trabajo antes de hacer cambios:

```sh
whoami
hostname
pwd
```

<DocsFigure src="/anyterm/identity-en.webp" :crop="[360, 0, 1070, 630]" alt="Comprobación del usuario y del directorio remotos" caption="Confirma que el usuario remoto, el nombre de host y el directorio de trabajo coinciden con la máquina que querías abrir." :width="2480" :height="1500" />

Al completar una conexión o una prueba SSH, AnyTerm ejecuta además una consulta de solo lectura en un canal aparte para detectar el sistema operativo y su versión, actualizando el icono de la tarjeta del host para distinguir distribuciones Linux, macOS y servidores Windows de un vistazo.

::: warning Comprueba la cuenta activa antes de cambios sensibles
Un inicio de sesión correcto solo demuestra que las credenciales usadas son válidas en ese destino. Si `whoami` o la cabecera del panel muestran una cuenta o un entorno distinto al esperado, cierra la pestaña y elige la conexión correcta en la tarjeta del host antes de ejecutar comandos.
:::

## Siguientes pasos

Con tu primera shell verificada, organiza rutas con varias cuentas o abre un panel SFTP junto a tu terminal.

<DocsCardGrid :cols="2">
  <DocsCard
    title="Hosts, rutas de salto y reenvío de puertos"
    description="Asocia varias cuentas a una misma máquina, importa configuraciones de OpenSSH o PuTTY y encadena servidores de salto."
    href="/es/docs/anyterm/hosts-and-routes"
    icon="server"
  />
  <DocsCard
    title="SFTP y edición de archivos"
    description="Abre archivos remotos junto a tu shell SSH activa y edita archivos de configuración directamente."
    href="/es/docs/anyterm/sftp"
    icon="folder"
  />
</DocsCardGrid>
