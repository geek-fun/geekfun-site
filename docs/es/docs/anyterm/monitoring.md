---
title: "AnyTerm | Monitorización"
description: "Compara la carga de varios hosts SSH y examina una máquina sin abrir una terminal interactiva en cada servidor."
outline: [2, 3]
---

# Monitorización

Compara la carga de varios hosts SSH y examina una máquina sin abrir una terminal interactiva en cada servidor.

## Observar varias máquinas

1. En el menú de acciones de la ficha del host, elige **Watch host**. Repite la operación en los hosts SSH que quieras comparar.
2. Abre **Monitoring**, elige un intervalo de actualización y pulsa **Start monitoring**. Responde a las solicitudes de conexión y espera varias muestras.
3. Selecciona la fila de un host con mucha actividad. Compara la CPU con el uso de memoria, disco y red en el mismo intervalo.

<DocsFigure src="/anyterm/monitor-en.webp" alt="Historial de CPU y métricas de cuatro hosts" caption="El historial del servidor seleccionado aparece encima de la tabla comparativa." :width="2480" :height="1500" eager />

## Interpretar los huecos

Comprueba la hora de la última muestra antes de interpretar una cifra baja como señal de recuperación. Una pausa o un fallo en la recogida deja un intervalo sin datos. Pausa el sondeo al terminar.

Si un host deja de enviar datos, revisa la ruta SSH y las credenciales. Confirma que la cuenta puede ejecutar comandos remotos. El acceso a una terminal interactiva no garantiza que estén disponibles los comandos necesarios.

## Guías relacionadas

<div class="docs-section-links">

- [Primera conexión SSH](/es/docs/anyterm/first-ssh-connection)
- [Solución de problemas](/es/docs/anyterm/troubleshooting)

</div>
