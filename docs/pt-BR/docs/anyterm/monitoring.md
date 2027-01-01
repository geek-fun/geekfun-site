---
title: "Monitoramento de hosts SSH no AnyTerm"
description: "Monte uma lista de acompanhamento de hosts SSH, compare carga de CPU, memória, disco e rede lado a lado, inspecione o histórico de cada servidor e interprete lacunas de coleta corretamente."
outline: [2, 3]
---

# Monitoramento

Quando um incidente envolve várias máquinas, abrir um shell interativo em cada servidor só para rodar `top` ou `df` atrasa a triagem. A visualização **Monitoring** do AnyTerm coleta snapshots leves de recursos sobre suas conexões SSH já configuradas para você comparar a carga de vários servidores e ir direto ao host sobrecarregado.

## Monte uma lista de acompanhamento e compare hosts

<DocsSteps>

### Adicione hosts SSH à lista de acompanhamento

Em **Hosts**, abra o menu de ações de um cartão de host e escolha **Watch host** (ou marque favoritos para manter os servidores principais agrupados). Repita o processo em cada servidor SSH que deseja comparar.

### Inicie a coleta e defina o intervalo

Abra **Monitoring**, escolha um intervalo de atualização adequado à sua janela de triagem e clique em **Start monitoring**. Responda a eventuais solicitações de frase-senha, OTP ou chave de host e aguarde alguns ciclos de coleta para formar a linha de base.

### Investigue um host específico

Clique em qualquer linha da tabela comparativa para plotar o histórico dessa máquina acima da tabela. Compare tendências de CPU, memória, disco e rede na mesma janela de tempo e abra direto um shell SSH ou painel SFTP Files desse servidor se precisar conferir logs ou processos.

</DocsSteps>

<DocsFigure src="/anyterm/monitor-en.webp" alt="Histórico de CPU e métricas de quatro hosts" caption="Compare a carga entre servidores SSH monitorados na tabela e selecione qualquer host para acompanhar o histórico recente de métricas." :width="2480" :height="1500" eager />

## Interprete carimbos de data e lacunas de coleta

Ler os gráficos de monitoramento com precisão é tão importante quanto coletar os dados:

- **Verifique o horário da última amostra**: Confira sempre quando chegou a amostra mais recente antes de interpretar um gráfico estável ou baixo como recuperação. Uma coleta pausada, queda de VPN ou canal SSH travado deixa uma lacuna, não um zero real.
- **Pause ao concluir**: Clique em **Pause** assim que terminar a investigação para que o AnyTerm não continue consultando máquinas de produção em segundo plano sem necessidade.
- **Confira permissões de comandos não interativos**: Se apenas um host parar de reportar enquanto o shell interativo continua abrindo, verifique a rota SSH, as credenciais e se a conta de login tem permissão para executar comandos padrão de leitura do sistema via canais SSH exec.

::: tip O monitoramento dispensa agentes no servidor
Como o AnyTerm lê as métricas pela conexão e rota SSH já configuradas, você não precisa instalar nenhum daemon nem abrir portas extras no firewall dos servidores monitorados.
:::

## Próximos passos

<DocsCardGrid :cols="2">
  <DocsCard
    title="Terminal e tmux"
    description="Passe de um host sobrecarregado em Monitoring direto para um shell SSH interativo ou uma sessão tmux."
    href="/pt-BR/docs/anyterm/terminal-and-tmux"
    icon="terminal"
  />
  <DocsCard
    title="Solução de problemas"
    description="Diagnostique amostras ausentes, timeouts de rede e falhas de autenticação SSH."
    href="/pt-BR/docs/anyterm/troubleshooting"
    icon="wrench"
  />
</DocsCardGrid>
