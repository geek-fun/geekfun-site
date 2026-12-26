---
title: "AnyTerm | Solução de problemas"
description: "Localize a última etapa que funcionou. O acesso à rede, a autenticação e a abertura do shell são verificações diferentes."
outline: [2, 3]
---

# Solução de problemas

Localize a última etapa que funcionou. O acesso à rede, a autenticação e a abertura do shell são verificações diferentes.

## Antes de entrar

1. **Tempo esgotado** · Confira endereço e porta. Verifique se a VPN ou o servidor de salto estão disponíveis. Nomes internos podem depender da rede autorizada.
2. **Chave do host alterada** · Cancele. Confirme uma eventual reinstalação ou rotação de chave e obtenha a nova impressão digital por outro canal. Preserve o registro anterior até confirmar.
3. **Falha de autenticação** · Verifique usuário e chaveiro. A senha da chave privada pode diferir da senha da conta. Confira se o servidor exige outro fator.

<DocsFigure src="/anyterm/hosts-en.webp" alt="Cartões de hosts com conexões SSH, RDP e VNC" caption="Confira a conta e a rota no cabeçalho antes de investigar o aplicativo." :width="2480" :height="1500" eager />

## Depois de entrar

Se a lista de comandos estiver vazia, verifique os marcadores do shell. Se faltarem arquivos, compare o destino SFTP com o terminal. Atualize a lista do tmux antes de repetir uma tarefa.

Ao pedir ajuda, inclua versão, sistema, rota, passo e erro sanitizado. Remova senhas, endereços, chaves, tokens e saídas completas do terminal.

## Guias relacionados

<div class="docs-section-links">

- [Primeira conexão SSH](/pt-BR/docs/anyterm/first-ssh-connection)
- [Terminal e tmux](/pt-BR/docs/anyterm/terminal-and-tmux)

</div>
