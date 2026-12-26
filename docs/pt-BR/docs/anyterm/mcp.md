---
title: "AnyTerm | Permissões do MCP"
description: "Dê a um agente externo acesso a uma máquina de teste pela ponte MCP local. Compartilhar a saída de um terminal exige uma permissão separada."
outline: [2, 3]
---

# Permissões do MCP

Dê a um agente externo acesso a uma máquina de teste pela ponte MCP local. Compartilhar a saída de um terminal exige uma permissão separada.

## Conecte um cliente local

1. Em **Agents → Client access**, ative a ponte e conceda apenas os recursos necessários à conexão de teste. Mantenha o aplicativo aberto.
2. Se o cliente aceitar stdio, use o caminho real do executável do AnyTerm como comando e `mcp-serve` como único argumento. Mantenha os segredos SSH fora da configuração do cliente.
3. Compartilhe apenas a aba desejada. Peça ao cliente para executar `pwd`. Em **Agents → Activity**, confira cliente, destino e comando. Negue o primeiro pedido. Repita e aprove uma vez.

<DocsFigure src="/anyterm/agents-en.webp" :crop="[1392, 0, 1088, 708]" alt="Solicitação MCP para executar pwd" caption="O painel mostra o cliente local, o destino e o comando antes da aprovação." :width="2480" :height="1500" eager />

## Revogue e teste

Interrompa o compartilhamento da aba e remova a permissão do host. Repita a solicitação e confirme que a autorização anterior deixou de funcionar. Confira a decisão no histórico.

Para executar um comando em segundo plano, mantenha a conexão SSH. Acompanhe-o em **Agent jobs**. Após cancelar, confira se algum processo filho independente continuou ativo.

## Guias relacionados

<div class="docs-section-links">

- [Assistente de IA](/pt-BR/docs/anyterm/assistant)
- [Cofre de credenciais](/pt-BR/docs/anyterm/credential-vault)

</div>
