---
title: "AnyTerm | Monitoramento"
description: "Compare o uso de recursos de vários hosts SSH sem abrir um terminal interativo em cada um."
outline: [2, 3]
---

# Monitoramento

Compare o uso de recursos de vários hosts SSH sem abrir um terminal interativo em cada um.

## Acompanhe um grupo

1. No menu de ações do cartão, use **Watch host**. Repita nos servidores que quer comparar.
2. Abra **Monitoring**, ajuste o intervalo e clique em **Start monitoring**. Conclua a autenticação e espere algumas amostras.
3. Clique na linha mais ocupada e compare CPU, memória, disco e atividade de rede no mesmo período.

<DocsFigure src="/anyterm/monitor-en.webp" alt="Histórico de CPU e métricas de quatro hosts" caption="O histórico da máquina selecionada aparece acima da tabela comparativa." :width="2480" :height="1500" eager />

## Verifique as lacunas

Confira o horário da última amostra. Um valor antigo após falha ou pausa na coleta não indica recuperação. Pause a coleta ao terminar.

Se só uma máquina parar de responder, teste a rota e a conta SSH. Verifique se ela pode executar comandos remotos e se as ferramentas de coleta estão disponíveis.

## Guias relacionados

<div class="docs-section-links">

- [Primeira conexão SSH](/pt-BR/docs/anyterm/first-ssh-connection)
- [Solução de problemas](/pt-BR/docs/anyterm/troubleshooting)

</div>
