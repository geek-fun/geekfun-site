---
title: "Permissões do MCP, atividade de agentes e Take over no AnyTerm"
description: "Conecte Claude Code, Codex ou Cursor ao AnyTerm por MCP stdio local, aplique permissões por host e por aba, aprove comandos e assuma o controle de terminais ativos."
outline: [2, 3]
---

# Permissões do MCP

O AnyTerm incorpora uma ponte local do Model Context Protocol (MCP) para que agentes externos de código como Claude Code, OpenAI Codex, Cursor, Windsurf ou OpenCode possam inspecionar logs, verificar recursos ou executar comandos aprovados nos hosts salvos sem nunca receber suas senhas SSH, chaves privadas ou sementes OTP.

A ponte vem desativada por padrão, roda apenas na sua máquina local e não exige conta nem assinatura GEEKFUN.

## Conecte um cliente MCP local

<DocsSteps>

### Ative a ponte e libere um host de teste

Abra **Agents → Client access**, ative a ponte local e libere apenas os recursos necessários para um host de teste fora de produção. Mantenha o aplicativo desktop do AnyTerm aberto enquanto o cliente estiver conectado.

### Aponte seu cliente MCP stdio para o AnyTerm

Configure o agente de código para iniciar o executável instalado do AnyTerm com `mcp-serve` como único argumento (substitua o caminho pelo local de instalação no seu sistema operacional). Não coloque credenciais SSH nem chaves de host na configuração do cliente MCP.

::: code-group

```json [macOS (Claude Code / Cursor)]
{
  "mcpServers": {
    "anyterm": {
      "command": "/Applications/AnyTerm.app/Contents/MacOS/anyterm",
      "args": ["mcp-serve"]
    }
  }
}
```

```json [Windows (x64)]
{
  "mcpServers": {
    "anyterm": {
      "command": "C:\\Program Files\\AnyTerm\\anyterm.exe",
      "args": ["mcp-serve"]
    }
  }
}
```

```json [Linux (.deb / .rpm)]
{
  "mcpServers": {
    "anyterm": {
      "command": "/usr/bin/anyterm",
      "args": ["mcp-serve"]
    }
  }
}
```

:::

Se você também usa compilações do Data Studio MCP (`@geek-fun/data-studio-mcp`) com suporte ao AnyTerm, elas descobrem automaticamente a ponte desktop em execução.

### Compartilhe uma aba e valide a aprovação

Permissões de host e visibilidade do terminal são controles independentes. Compartilhe a saída do terminal apenas para a aba SSH desejada e peça ao agente de código para executar `pwd` nesse host de teste. Abra **Agents → Activity**, confira o cliente solicitante, o host de destino e o comando exato, negue a primeira solicitação para validar o bloqueio e depois repita aprovando uma vez.

</DocsSteps>

<DocsFigure src="/anyterm/agents-en.webp" :crop="[1392, 0, 1088, 708]" alt="Solicitação de aprovação MCP para executar pwd" caption="Agents → Activity exibe o cliente solicitante, o host de destino, o ambiente e o comando exato ao lado dos controles de aprovar e recusar." :width="2480" :height="1500" eager />

## Modelo de permissão e revisão em duas camadas

O AnyTerm vincula cada solicitação de agente ao cliente local autenticado, ao host de destino, ao ID da sessão em execução e ao prazo de revisão:

| Escopo | O que controla | Limite de segurança |
| --- | --- | --- |
| **Permissões de host** (**Agents → Client access**) | Quais hosts salvos e quais capacidades um cliente externo pode solicitar. | Uma política somente leitura não consegue executar um comando de shell, nem mesmo `pwd`. |
| **Compartilhamento por aba** | Se um cliente MCP pode ler a saída do terminal, inspecionar arquivos ou rodar verificações em uma aba específica aberta. | Abas não compartilhadas permanecem invisíveis; fechar uma aba invalida sua identidade de execução. |
| **Revisão de comandos e arquivos** | Comandos em primeiro plano (no modo Ask), comandos em segundo plano (`anyterm__run_command` com `background: true`), ações destrutivas e substituições de arquivos. | Substituições de arquivos verificam a revisão esperada; se o arquivo mudou, exige nova leitura e nova decisão. |
| **Verificações fixas de recursos** | Amostra pontual de recursos Linux ou concessão limitada de 5 minutos naquele alvo exato. | Encerrar o compartilhamento, bloquear o cofre, trocar de alvo ou limpar tarefas revoga a concessão na hora. |
| **Áreas de trabalho remotas e cofre** | Telas RDP/VNC, teclado/ponteiro/área de transferência e cofres bloqueados. | Permissões de agente nunca concedem controle de área de trabalho remota e nunca desbloqueiam um cofre bloqueado. |

## Acompanhe tarefas, assuma o controle ou interrompa todos os agentes

Abra **Agents** para acompanhar e controlar cada ação de agente em todos os hosts abertos:

- **Needs attention**: Filtre direto para aprovações pendentes, pedidos de entrada, revisões expiradas, falhas e resultados incertos. Pesquise por host, ambiente, rota, capacidade, cliente ou ID da solicitação e expanda qualquer linha para inspecionar a linha do tempo de eventos.
- **Take over**: Clique em **Take over** em uma tarefa para bloquear imediatamente novas ações daquele cliente no terminal afetado, encerrar decisões pendentes e ir direto para o painel original para concluir o trabalho manualmente.
- **Revoke caller vs Revoke all access**: **Revoke caller** bloqueia aquela conversa ou sessão específica do cliente no processo atual do aplicativo. Para impedir novas sessões de clientes também, remova as permissões de host em **Client access** ou clique em **Revoke all access** (o bloqueio global persiste após reiniciar; clicar em **Resume agent access** depois nunca reexecuta comandos antigos nem reabre abas compartilhadas).
- **Tarefas em segundo plano (Agent jobs)**: Comandos aprovados em segundo plano retornam um `job_id` que os clientes podem consultar ou cancelar com `anyterm__command_job` (`status` / `cancel`) enquanto a sessão SSH permanecer aberta (até 6 tarefas simultâneas, limite de 24 horas). Use **Mute jobs 30 min** para silenciar avisos de conclusão mantendo os pedidos de aprovação visíveis.

::: warning Verifique o estado remoto após cancelamento ou `Outcome unknown`
Cancelar um comando em segundo plano envia `TERM` e fecha o canal de execução SSH, o que não garante que processos filhos desanexados tenham terminado. Se uma tarefa terminar como **Outcome unknown** ou falhar no meio do caminho, verifique manualmente o processo ou arquivo remoto antes de repetir um comando com efeitos colaterais.
:::

## Fronteira de confiança local

A ponte desktop autentica clientes locais com uma credencial bearer por sessão e mantém a atribuição imutável de auditoria separada do histórico do chat. Limpar tarefas concluídas remove concessões temporárias de diagnóstico e o cache filtrado em memória (até 8 leituras de `64 KiB` cada), mantendo ativas as restrições de clientes bloqueados. Proteja sua conta local do sistema operacional: qualquer processo local capaz de ler as credenciais de descoberta do seu usuário compartilha essa mesma fronteira de confiança.

## Próximos passos

<DocsCardGrid :cols="2">
  <DocsCard
    title="Assistente de IA"
    description="Use o Assistente integrado junto aos clientes MCP locais com regras compartilhadas de Command safety."
    href="/pt-BR/docs/anyterm/assistant"
    icon="sparkles"
  />
  <DocsCard
    title="Cofre de credenciais"
    description="Entenda como o cofre local protege seus segredos para que clientes MCP nunca vejam senhas nem chaves privadas."
    href="/pt-BR/docs/anyterm/credential-vault"
    icon="shield"
  />
</DocsCardGrid>
