---
title: "AnyTerm | Primeira conexão SSH"
description: "Peça ao administrador o endereço do servidor, a porta SSH, o usuário e a impressão digital da chave do host. Use uma máquina à qual você tenha acesso autorizado."
outline: [2, 3]
---

# Primeira conexão SSH

Peça ao administrador o endereço do servidor, a porta SSH, o usuário e a impressão digital da chave do host. Use uma máquina à qual você tenha acesso autorizado.

## Abra um terminal

1. Em **Hosts**, clique em **+** e adicione um host. Dê um nome fácil de reconhecer e informe o endereço real. Os domínios das imagens são fictícios.
2. Adicione **SSH**, informe a porta atribuída (em geral 22) e o usuário. Escolha uma senha, chave salva, arquivo de chave privada ou agente SSH aceito pelo servidor. Salve.
3. No cartão do host, clique em **SSH**. Compare a impressão digital completa com a recebida de uma fonte confiável. Cancele se houver divergência.

<DocsFigure src="/anyterm/setup-en.webp" :crop="[606, 140, 1268, 1220]" alt="Configurações de SSH do Edge API" caption="Informe o endereço e o usuário do seu servidor. A porta padrão do SSH é 22." :width="2480" :height="1500" eager />

## Confira o destino

Em um servidor Linux ou macOS, execute os comandos de leitura abaixo. Confira o usuário, o nome da máquina e o diretório de trabalho.

```sh
whoami
hostname
pwd
```

<DocsFigure src="/anyterm/identity-en.webp" :crop="[360, 0, 1070, 630]" alt="Conferência do usuário e da pasta remota" caption="Neste exemplo, o usuário demo está conectado a edge e a pasta atual é /srv/edge." :width="2480" :height="1500" />

Se o usuário for outro, encerre a conexão e escolha a conta certa no cartão. Contas diferentes na mesma máquina podem ter permissões diferentes.

## Guias relacionados

<div class="docs-section-links">

- [Hosts e servidores de salto](/pt-BR/docs/anyterm/hosts-and-routes)
- [SFTP e edição de arquivos](/pt-BR/docs/anyterm/sftp)

</div>
