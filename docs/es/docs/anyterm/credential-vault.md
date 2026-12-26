---
title: "AnyTerm | Bóveda de credenciales"
description: "Elige cómo desbloquear las contraseñas, las claves privadas y las semillas de códigos de un solo uso. La bóveda cifrada se guarda en este dispositivo."
outline: [2, 3]
---

# Bóveda de credenciales

Elige cómo desbloquear las contraseñas, las claves privadas y las semillas de códigos de un solo uso. La bóveda cifrada se guarda en este dispositivo.

## Configurar el acceso local

1. Elige **Standard** para usar el llavero del sistema al iniciar o **Hardened** para introducir la contraseña maestra en cada inicio. Hardened también bloquea la bóveda al bloquear la pantalla o tras cinco minutos sin usar credenciales.
2. Escribe o genera una contraseña maestra de al menos 12 caracteres. Guárdala en un gestor de contraseñas antes de confirmar. Ambos modos la requieren al crear una bóveda.
3. Descarga la clave de recuperación y guárdala aparte. Quien disponga del archivo y de los datos cifrados correspondientes podrá acceder a las credenciales.

<DocsFigure src="/anyterm/vault-en.webp" :crop="[568, 173, 848, 854]" alt="Opciones de desbloqueo de la bóveda" caption="El modo de inicio determina cuándo se solicita la contraseña maestra." :width="1984" :height="1200" eager />

## Recuperación y cambio de equipo

En **Settings → Credential vault**, consulta el estado de bloqueo o vuelve a intentar el desbloqueo del sistema. Usa la contraseña maestra si falla. La clave de recuperación requiere los datos cifrados y sus metadatos.

La exportación de hosts excluye contraseñas, claves privadas y semillas OTP. Comprueba que tienes las credenciales originales antes de cambiar de equipo. Iniciar sesión no recupera una bóveda perdida.

## Guías relacionadas

<div class="docs-section-links">

- [Instalación](/es/docs/anyterm/installation)
- [Hosts y servidores de salto](/es/docs/anyterm/hosts-and-routes)

</div>
