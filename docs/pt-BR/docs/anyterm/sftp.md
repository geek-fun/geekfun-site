---
title: "AnyTerm | SFTP e edição de arquivos"
description: "Use a conexão SSH para trabalhar com arquivos. Confira a conta e o caminho reais do SFTP antes de enviar ou salvar."
outline: [2, 3]
---

# SFTP e edição de arquivos

Use a conexão SSH para trabalhar com arquivos. Confira a conta e o caminho reais do SFTP antes de enviar ou salvar.

## Edite um arquivo remoto

1. No menu de divisão do terminal SSH, escolha **Open Files alongside**. O servidor precisa oferecer o subsistema SFTP.
2. Entre em um diretório que sua conta possa ler. Compare o destino acima da lista com o terminal e abra um arquivo de texto pequeno.

<DocsFigure src="/anyterm/files-en.webp" alt="Lista de arquivos do Edge API via SFTP" caption="Confira a conta acima do caminho. No exemplo, demo está em /srv/edge." :crop="[1208, 154, 1272, 1280]" :width="2480" :height="1500" eager />

3. Altere um arquivo de teste, salve e abra novamente para conferir. Acompanhe envios, downloads e conflitos em **Transfers**.

<DocsFigure src="/anyterm/editor-en.webp" :crop="[420, 130, 1640, 1240]" alt="README.md aberto no editor remoto" caption="Antes de salvar, confira o caminho completo e a conta no topo do editor." :width="2480" :height="1500" />

## Se o terminal mudar de máquina

O acompanhamento do diretório depende dos marcadores do shell. Depois de entrar em um contêiner ou usar SSH dentro do terminal, o painel de arquivos pode continuar no servidor original. Abra outra conexão para o novo destino.

Se outro processo alterou o arquivo, recarregue-o e compare as versões. Se o resultado da transferência for incerto, confira o destino antes de tentar de novo.

## Guias relacionados

<div class="docs-section-links">

- [Terminal e tmux](/pt-BR/docs/anyterm/terminal-and-tmux)
- [Hosts e servidores de salto](/pt-BR/docs/anyterm/hosts-and-routes)

</div>
