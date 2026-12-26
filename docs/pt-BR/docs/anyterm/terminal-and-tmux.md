---
title: "AnyTerm | Terminal e tmux"
description: "Use os marcadores do shell para investigar falhas. Para continuar uma tarefa interativa depois de uma queda, inicie-a no tmux remoto."
outline: [2, 3]
---

# Terminal e tmux

Use os marcadores do shell para investigar falhas. Para continuar uma tarefa interativa depois de uma queda, inicie-a no tmux remoto.

## Inspecione um comando

1. No painel SSH, abra **Session activity → Settings**. O modo automático lê os marcadores disponíveis. Se a lista estiver vazia, selecione Bash 4.4+, Zsh ou Fish e abra outra aba SSH comum.
2. Execute uma verificação e abra **Commands**. Confira a saída, o tempo e o código de saída que o shell informou no painel ativo.
3. Com o histórico ativo, digite dois caracteres no prompt integrado. Use Alt + seta direita (Option no Mac) para completar ou Esc para dispensar.

<DocsFigure src="/anyterm/activity-en.webp" :crop="[664, 228, 1152, 1044]" alt="Falha na verificação de integridade da sessão" caption="O código de saída 1 indica uma falha. Confira a saída antes de compartilhá-la." :width="2480" :height="1500" eager />

## Retome pelo tmux

Com o tmux instalado no servidor, abra **Session activity → tmux** e crie uma sessão antes de iniciar a compilação. Com os atalhos padrão, pressione Ctrl+B e depois D para sair sem encerrá-la. Reconecte-se, atualize a lista e use **Attach**.

<DocsFigure src="/anyterm/tmux-en.webp" :crop="[660, 410, 1160, 680]" alt="Sessão do tmux build sem clientes conectados" caption="Escolha Attach ao lado de build para voltar à sessão existente." :width="2480" :height="1500" />

**Restore and connect** reabre o layout. Shells comuns iniciam novos processos. Reiniciar o servidor pode encerrar o tmux. Se os ajustes temporários afetarem o prompt, volte a Automatic e reabra o terminal.

## Guias relacionados

<div class="docs-section-links">

- [SFTP e edição de arquivos](/pt-BR/docs/anyterm/sftp)
- [Assistente de IA](/pt-BR/docs/anyterm/assistant)

</div>
