---
title: "AnyTerm | Documentação"
description: "O AnyTerm reúne terminais SSH, arquivos via SFTP e áreas de trabalho remotas no macOS, Windows e Linux. Para começar, tenha em mãos um servidor e uma conta com acesso autorizado."
outline: [2, 3]
---

# AnyTerm Documentação

O AnyTerm reúne terminais SSH, arquivos via SFTP e áreas de trabalho remotas no macOS, Windows e Linux. Para começar, tenha em mãos um servidor e uma conta com acesso autorizado.

Um host representa uma máquina. Crie uma conexão para cada conta ou protocolo. Em Sessions, você trabalha com os terminais, arquivos e áreas de trabalho que abriu.

<div class="docs-section-links">

- [Instalação](/pt-BR/docs/anyterm/installation)
- [Primeira conexão SSH](/pt-BR/docs/anyterm/first-ssh-connection)
- [Cofre de credenciais](/pt-BR/docs/anyterm/credential-vault)

</div>

<DocsFigure src="/anyterm/files-en.webp" alt="Painéis SSH e SFTP do Edge API" caption="O painel exibe o destino SFTP e o conteúdo de /srv/edge ao lado do terminal." :width="2480" :height="1500" eager />

As capturas mostram a interface em inglês com dados de exemplo. Confira a conta, o ambiente e o endereço da sua conexão antes de fazer alterações.

## Primeiros passos

- **[Instalação](/pt-BR/docs/anyterm/installation)** — Escolha o instalador do seu sistema e configure o cofre no primeiro acesso. Você pode usar o SSH sem uma conta GEEKFUN.
- **[Primeira conexão SSH](/pt-BR/docs/anyterm/first-ssh-connection)** — Peça ao administrador o endereço do servidor, a porta SSH, o usuário e a impressão digital da chave do host. Use uma máquina à qual você tenha acesso autorizado.
- **[Cofre de credenciais](/pt-BR/docs/anyterm/credential-vault)** — Defina como acessar senhas, chaves privadas e segredos de códigos de uso único. O cofre criptografado fica neste dispositivo.
- **[Hosts e servidores de salto](/pt-BR/docs/anyterm/hosts-and-routes)** — Associe várias contas à mesma máquina. Para acessar uma rede privada, verifique a rota ou o servidor de salto autorizado.

## Trabalho remoto

- **[Terminal e tmux](/pt-BR/docs/anyterm/terminal-and-tmux)** — Use os marcadores do shell para investigar falhas. Para continuar uma tarefa interativa depois de uma queda, inicie-a no tmux remoto.
- **[SFTP e edição de arquivos](/pt-BR/docs/anyterm/sftp)** — Use a conexão SSH para trabalhar com arquivos. Confira a conta e o caminho reais do SFTP antes de enviar ou salvar.
- **[Área de trabalho remota](/pt-BR/docs/anyterm/remote-desktop)** — Use RDP para abrir uma sessão do Windows ou VNC para acessar uma tela compartilhada. O serviço remoto precisa estar ativo.
- **[Monitoramento](/pt-BR/docs/anyterm/monitoring)** — Compare o uso de recursos de vários hosts SSH sem abrir um terminal interativo em cada um.

## IA e acesso

- **[Assistente de IA](/pt-BR/docs/anyterm/assistant)** — Escolha o contexto a enviar ao provedor de IA ao investigar uma falha no terminal.
- **[Permissões do MCP](/pt-BR/docs/anyterm/mcp)** — Dê a um agente externo acesso a uma máquina de teste pela ponte MCP local. Compartilhar a saída de um terminal exige uma permissão separada.
- **[Solução de problemas](/pt-BR/docs/anyterm/troubleshooting)** — Localize a última etapa que funcionou. O acesso à rede, a autenticação e a abertura do shell são verificações diferentes.

[Baixar AnyTerm](/pt-BR/download#anyterm) · [GitHub](https://github.com/geek-fun/AnyTerm)
