---
title: "AnyTerm | Solución de problemas"
description: "Empieza por el último paso que funcionó. El acceso a la red, la autenticación y el inicio de la terminal se comprueban por separado."
outline: [2, 3]
---

# Solución de problemas

Empieza por el último paso que funcionó. El acceso a la red, la autenticación y el inicio de la terminal se comprueban por separado.

## Antes de iniciar sesión

1. **Tiempo de espera agotado** · Verifica el puerto y la dirección, luego la VPN o el servidor de salto. Es posible que el nombre interno solo se resuelva en la red autorizada.
2. **Cambio de clave del host** · Cancela la conexión. Confirma si se reinstaló el servidor o se renovó la clave y obtén la nueva huella por otro canal. Conserva el registro de confianza hasta verificar el cambio.
3. **Error de autenticación** · Comprueba el usuario y el llavero. Distingue la frase de paso de una clave cifrada de la contraseña de la cuenta remota. Averigua si se exige otro factor.

<DocsFigure src="/anyterm/hosts-en.webp" alt="Fichas de hosts con conexiones SSH, RDP y VNC" caption="Comprueba la cuenta y la ruta en la cabecera antes de investigar un fallo de la aplicación." :width="2480" :height="1500" eager />

## Después de iniciar sesión

Si la lista de comandos está vacía, revisa las marcas del intérprete. Si faltan archivos, compara el destino SFTP con el host de la terminal. Si desaparece una pestaña de tmux, actualiza la lista de sesiones antes de iniciar otra tarea.

Al notificar un problema, incluye versión, sistema operativo, tipo de ruta, paso y error sin datos confidenciales. Omite contraseñas, direcciones, claves privadas, tokens y registros sin filtrar.

## Guías relacionadas

<div class="docs-section-links">

- [Primera conexión SSH](/es/docs/anyterm/first-ssh-connection)
- [Terminal y tmux](/es/docs/anyterm/terminal-and-tmux)

</div>
