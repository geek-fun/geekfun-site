---
title: "AnyTerm | Assistente de IA"
description: "Escolha o contexto a enviar ao provedor de IA ao investigar uma falha no terminal."
outline: [2, 3]
---

# Assistente de IA

Escolha o contexto a enviar ao provedor de IA ao investigar uma falha no terminal.

## Investigue uma requisição

1. Em **Settings → Assistant**, selecione um provedor e um modelo. Forneça as credenciais exigidas pelo provedor. Para usar apenas o SSH, pode deixar esses campos vazios.
2. Abra o Assistente no terminal conectado. Em **Session activity**, use **Review with AI** em um comando que falhou. Confira o trecho preparado e retire informações confidenciais mesmo após a filtragem automática.
3. Pergunte, por exemplo, “A rota de cache retornou 503 após 506 ms. Qual log devo verificar primeiro?” Confira o diretório e o host antes de inserir um comando.

<DocsFigure src="/anyterm/assistant-en.webp" alt="Resposta do assistente ao erro HTTP 503" caption="O Assistente sugere consultar o log do cache. Você decide se executa o comando." :crop="[1532, 0, 948, 1270]" :width="2480" :height="1500" eager />

## Revise o que será enviado

O provedor escolhido recebe a pergunta e o contexto incluído. Confira a política de dados e as tarifas. Para uma dúvida geral, descreva o sintoma sem anexar a saída.

Uma sugestão pode alterar o sistema. Revise argumentos, conta e diretório. Use **Command safety** para bloquear padrões indesejados.

## Guias relacionados

<div class="docs-section-links">

- [Terminal e tmux](/pt-BR/docs/anyterm/terminal-and-tmux)
- [Permissões do MCP](/pt-BR/docs/anyterm/mcp)

</div>
