---
title: "AnyTerm | Área de trabalho remota"
description: "Use RDP para abrir uma sessão do Windows ou VNC para acessar uma tela compartilhada. O serviço remoto precisa estar ativo."
outline: [2, 3]
---

# Área de trabalho remota

Use RDP para abrir uma sessão do Windows ou VNC para acessar uma tela compartilhada. O serviço remoto precisa estar ativo.

## Abra a área de trabalho

1. Para uma conexão avulsa, use **Sessions → + → Remote desktop**. Para reutilizá-la, adicione o protocolo no cartão do host.
2. O RDP costuma usar a porta 3389 e exige TLS e autenticação no nível da rede. O VNC geralmente usa a porta 5900. Confirme a porta e o modo de segurança.
3. Escolha conexão direta ou uma rota SSH salva até o serviço local na máquina SSH. Verifique a impressão digital do certificado por um canal confiável. Use VNC clássico apenas via SSH ou em rede isolada.

<DocsFigure src="/anyterm/desktop-en.webp" :crop="[550, 96, 896, 1037]" alt="Configuração de conexão rápida por RDP" caption="O formulário mostra a rota, a conta RDP, a resolução e o modo de visualização." :width="1984" :height="1200" eager />

## Compartilhe o controle

Use **View only** para observar. Com o controle ativo, clique na tela para capturar o teclado e pressione Ctrl + Alt + G para liberá-lo.

Se alguém assumir o controle local, combine com essa pessoa antes de reconectar. Encerrar o SSH compartilhado interrompe as áreas de trabalho dependentes.

## Guias relacionados

<div class="docs-section-links">

- [Hosts e servidores de salto](/pt-BR/docs/anyterm/hosts-and-routes)
- [Solução de problemas](/pt-BR/docs/anyterm/troubleshooting)

</div>
