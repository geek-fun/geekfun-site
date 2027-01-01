---
title: "Assistente de IA no AnyTerm"
description: "Configure seu próprio provedor de LLM com armazenamento de chaves no cofre local, revise trechos filtrados do terminal, compacte o contexto e bloqueie comandos perigosos antes da execução."
outline: [2, 3]
---

# Assistente de IA

O AnyTerm traz um Assistente de IA opcional, no modelo traga-seu-próprio-provedor, integrado ao lado do terminal. Você não precisa de conta nem assinatura GEEKFUN para usá-lo, e pode deixá-lo totalmente sem configuração se preferir trabalhar apenas com SSH, SFTP e área de trabalho remota.

## Configure um provedor e investigue um erro

<DocsSteps>

### Adicione um provedor de modelos

Abra **Settings → Assistant** e configure um ou mais provedores, modelos e controles de raciocínio. Todas as chaves de API informadas ficam criptografadas no seu cofre local Stronghold e são enviadas somente ao endpoint do provedor configurado por você.

### Anexe contexto filtrado de forma intencional

Abra o Assistente a partir de uma aba SSH conectada. Diante de um comando com falha, clique em **Review with AI** dentro de **Session activity** para preparar um trecho filtrado do erro. Inspecione o texto preparado antes de enviar e remova quaisquer hostnames internos, tokens ou dados proprietários restantes mesmo após a filtragem automática. Nada é enviado automaticamente, e preparar um trecho preserva o rascunho que você já digitou.

### Revise comandos sugeridos antes de agir

Faça uma pergunta objetiva baseada na falha, por exemplo: `"O endpoint de cache retornou 503 após 506 ms. Qual log devo verificar primeiro?"` Confira o comando proposto, o host de destino, o diretório de trabalho e o usuário remoto. Copie ou insira no shell via bracketed paste como rascunho editável; executar continua sendo uma decisão explícita sua.

</DocsSteps>

<DocsFigure src="/anyterm/assistant-en.webp" alt="Resposta do Assistente ao erro HTTP 503" caption="Revise tanto o trecho preparado do terminal quanto qualquer comando sugerido antes de inserir ou executar em um servidor." :crop="[1532, 0, 948, 1270]" :width="2480" :height="1500" eager />

## Limite de contexto, segurança de comandos e tarefas em segundo plano

- **Compactação de contexto**: Conversas longas de investigação consomem tokens rapidamente. Acompanhe o contador de tokens em tempo real no painel do Assistente e clique em **Compact context** para resumir mensagens antigas sem perder o fio da análise atual.
- **Regras de segurança de comandos**: Abra **Settings → Assistant → Command safety** para definir padrões de comandos bloqueados (como exclusões destrutivas, limpeza de regras de firewall ou desligamentos). Essas regras valem de forma consistente tanto para sugestões do Assistente quanto para solicitações locais via MCP.
- **Aprovação e tarefas em segundo plano**: Quando você pede ao Assistente para executar um comando diretamente ou rodar uma tarefa não interativa em segundo plano, o AnyTerm exige aprovação explícita vinculada ao host e à sessão exatos. Acompanhe tarefas em andamento em **Session activity → Agent jobs** (até 6 tarefas simultâneas, limite de 24 horas por tarefa) ou abra **Agents** para linhas do tempo entre hosts e controles de tomada de controle.

## O que sai da sua máquina

| Categoria de dados | Enviado ao seu provedor de IA configurado? |
| --- | --- |
| Seu prompt no chat e trechos de terminal que você anexar explicitamente | Sim, para o endpoint do provedor escolhido (consulte a política de retenção e cobrança dele) |
| Senhas salvas, chaves privadas SSH, sementes OTP e senha mestra do cofre | **Nunca**; os segredos permanecem no cofre Stronghold local |
| Saída de terminal de abas que você não anexou nem compartilhou | **Nunca** |

Se precisar apenas de orientação geral sem compartilhar a saída do terminal, omita o trecho e descreva o sintoma com suas próprias palavras.

## Próximos passos

<DocsCardGrid :cols="2">
  <DocsCard
    title="Permissões do MCP e controle de agentes"
    description="Conecte agentes externos como Claude Code, Codex ou Cursor com aprovação por comando e Take over."
    href="/pt-BR/docs/anyterm/mcp"
    icon="lock"
  />
  <DocsCard
    title="Terminal e tmux"
    description="Ative a integração de shell para que comandos com falha apareçam em Session activity prontos para Review with AI."
    href="/pt-BR/docs/anyterm/terminal-and-tmux"
    icon="terminal"
  />
</DocsCardGrid>
