---
title: "Monitorización de hosts SSH en AnyTerm"
description: "Crea una lista de hosts SSH supervisados, compara el uso de CPU, memoria, disco y red en paralelo, analiza el historial de cada máquina e interpreta con precisión los huecos de muestreo."
outline: [2, 3]
---

# Monitorización

Cuando una incidencia afecta a varias máquinas, abrir una shell interactiva en cada servidor solo para ejecutar `top` o `df` ralentiza el diagnóstico. La vista **Monitoring** de AnyTerm recopila instantáneas ligeras de recursos sobre tus conexiones SSH existentes para que puedas comparar la carga en una lista supervisada y saltar directamente al host saturado.

## Crea una lista supervisada y compara hosts

<DocsSteps>

### Añade hosts SSH a tu lista supervisada

En **Hosts**, abre el menú de acciones de una tarjeta de host y selecciona **Watch host** (también puedes marcar favoritos para agrupar tus servidores clave). Repite el proceso en cada servidor SSH que quieras comparar.

### Inicia el sondeo y elige un intervalo

Abre **Monitoring**, selecciona un intervalo de actualización adecuado para tu ventana de diagnóstico y pulsa **Start monitoring**. Responde a cualquier solicitud de frase de paso, OTP o clave de host y deja pasar unos cuantos ciclos de sondeo para establecer una línea base.

### Profundiza en un host concreto

Haz clic en cualquier fila de la tabla comparativa para graficar el historial de esa máquina en la parte superior. Compara las tendencias de CPU, memoria, disco y red en el mismo tramo temporal y salta directamente a una shell SSH o al panel SFTP Files de ese servidor si necesitas revisar registros o procesos.

</DocsSteps>

<DocsFigure src="/anyterm/monitor-en.webp" alt="Historial de CPU y métricas de cuatro hosts" caption="Compara la carga de los servidores SSH supervisados en la tabla y selecciona cualquier host para ver su historial reciente de métricas." :width="2480" :height="1500" eager />

## Interpreta marcas de tiempo y huecos de muestreo

Leer las gráficas de monitorización con rigor es tan importante como recopilarlas:

- **Comprueba la hora de la última muestra**: Verifica siempre cuándo llegó el último dato antes de interpretar una gráfica plana o baja como una recuperación. Un recolector pausado, una VPN caída o un canal SSH bloqueado producen un hueco, no un cero real.
- **Pausa al terminar**: Pulsa **Pause** cuando acabe tu investigación para que AnyTerm no siga sondeando servidores de producción en segundo plano sin necesidad.
- **Revisa los permisos de ejecución no interactiva**: Si un host deja de enviar datos mientras su shell interactiva sigue abriendo con normalidad, comprueba su ruta SSH, sus credenciales y si la cuenta de inicio de sesión tiene permiso para ejecutar comandos estándar de solo lectura del sistema mediante canales `exec` de SSH.

::: tip La monitorización no requiere ningún agente en el servidor
Como AnyTerm obtiene las métricas a través de tu conexión y ruta SSH configuradas, no hace falta instalar ningún demonio ni abrir puertos adicionales en el cortafuegos de los servidores supervisados.
:::

## Siguientes pasos

<DocsCardGrid :cols="2">
  <DocsCard
    title="Terminal y tmux"
    description="Salta desde un host saturado en Monitoring hacia una shell SSH interactiva o una sesión de tmux."
    href="/es/docs/anyterm/terminal-and-tmux"
    icon="terminal"
  />
  <DocsCard
    title="Solución de problemas"
    description="Diagnostica muestras ausentes, tiempos de espera agotados y fallos de autenticación SSH."
    href="/es/docs/anyterm/troubleshooting"
    icon="wrench"
  />
</DocsCardGrid>
