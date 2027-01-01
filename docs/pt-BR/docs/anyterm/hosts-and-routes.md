---
title: "Hosts, servidores de salto e encaminhamento de portas no AnyTerm"
description: "Organize várias contas e protocolos em um mesmo host, importe arquivos do OpenSSH ou PuTTY com segurança, encadeie servidores de salto SSH e configure encaminhamento de portas."
outline: [2, 3]
---

# Hosts e servidores de salto

A maioria das máquinas em produção exige mais de uma forma de acesso: um usuário somente leitura para diagnóstico, uma conta de implantação, um canal SFTP ou uma área de trabalho VNC/RDP. No AnyTerm, você salva cada máquina física ou virtual uma única vez como um **Host** e associa conexões independentes de **SSH**, **RDP** e **VNC** a ela.

Clicar no nome do cartão abre os detalhes do host sem iniciar conexão. Os botões de protocolo no cartão abrem SSH, RDP ou VNC diretamente, ou permitem escolher entre contas e sessões já abertas quando um protocolo tem mais de uma entrada.

<DocsFigure src="/anyterm/connections-en.webp" :crop="[480, 205, 1024, 790]" alt="Configurações de contas e protocolos de um host" caption="Um único registro de host pode reunir várias contas SSH junto com conexões RDP ou VNC, cada uma com credenciais e rotas independentes." :width="1984" :height="1200" eager />

## Importe hosts existentes com segurança

Em vez de redigitar toda a infraestrutura, abra **Hosts → + → Import hosts** para revisar os registros antes de adicionar qualquer coisa:

| Origem | O que o AnyTerm importa | O que permanece intacto |
| --- | --- | --- |
| **JSON do AnyTerm (v1 ou v2 unificado)** | Hosts, conexões, rótulos de sistema operacional, grupos, tags, marcadores e rotas de salto. | As credenciais ficam na máquina de origem; vincule os Keychains novamente após importar. |
| **OpenSSH (`~/.ssh/config`)** | Aliases nomeados, endereço, usuário, porta, primeiro caminho de chave utilizável, intervalo de keepalive e arquivos `Include` estáticos. | Nunca modifica `~/.ssh/config`. Ignora comandos inline e variáveis de ambiente que possam embutir segredos. |
| **PuTTY (Registro do Windows ou `.reg`)** | Hostnames, portas, usuários e rotas das sessões salvas. | Chaves privadas e senhas precisam ser vinculadas a Keychains locais ou caminhos de chave verificados. |

Ao importar uma configuração extensa, filtre a lista de pré-visualização e use **Select all matches** para marcar os resultados filtrados sem perder o que você já selecionou. Lembre-se de incluir os bastions ou servidores de salto referenciados pelos destinos escolhidos e revise as diretivas do OpenSSH sem suporte exibidas como observações.

## Organize várias contas e protocolos

Clique no nome de qualquer host salvo para abrir seus detalhes e adicionar outras conexões para a mesma máquina:

1. **Separe níveis de privilégio**: Mantenha uma conta SSH somente leitura e uma conta de implantação no mesmo cartão de host, identificadas com clareza por finalidade e ambiente (por exemplo, `production` e `staging`).
2. **Reaproveite Keychains nomeados**: Guarde chaves SSH, senhas ou sementes OTP compartilhadas uma única vez em Keychains e aponte as conexões para eles. Atualizar o segredo no Keychain reflete automaticamente em todas as conexões vinculadas.
3. **Pesquise por sistema e tags**: A busca em **Hosts** filtra por nome do host, endereço, sistema operacional detectado e tags, incluindo tags recolhidas sob o indicador de contagem.

## Encadeie servidores de salto SSH

Para alcançar um servidor em rede privada sem expô-lo à internet, configure sua conexão SSH para passar por um ou mais servidores de salto SSH salvos:

1. Salve e teste primeiro o bastion ou servidor de salto para validar a impressão digital da chave dele.
2. Nas configurações SSH do destino privado, selecione as conexões SSH salvas na ordem exata da travessia.
3. Conecte e confira o cabeçalho da sessão ou **Connection details** para verificar a rota ordenada e a conta final antes de rodar comandos.

::: info Acesso ao servidor de salto vs login no destino
Um servidor de salto fornece apenas o transporte de rede até o próximo ponto; ele não concede autorização no servidor final. Se o bastion conectar normalmente mas o destino recusar o acesso, verifique separadamente o usuário, a chave autorizada ou o OTP exigido pela máquina final.
:::

## Configure encaminhamento de portas SSH

O AnyTerm aceita regras de encaminhamento de portas diretamente nas conexões SSH salvas, permitindo acessar serviços internos remotos (como um painel administrativo, um endpoint do Prometheus ou uma porta interna de banco de dados) por um canal SSH autenticado, sem precisar rodar um comando paralelo no terminal.

Antes de fechar uma sessão SSH compartilhada que sustenta encaminhamentos de porta ativos, áreas de trabalho remotas tuneladas, painéis SFTP ou compartilhamentos MCP, o AnyTerm exibe um aviso listando todas as sessões dependentes para evitar quedas inesperadas de túneis ativos.

## Exporte e compartilhe estruturas de hosts

Use **Export hosts** para gravar um inventário JSON unificado com metadados dos hosts, conexões por protocolo, grupos, tags e rotas de salto. Como senhas, chaves privadas e sementes OTP nunca entram no arquivo exportado, você pode migrar definições de hosts para outra máquina ou compartilhar listas de servidores com a equipe com tranquilidade, vinculando depois os Keychains locais e conferindo os caminhos de chave no computador de destino.

## Próximos passos

<DocsCardGrid :cols="2">
  <DocsCard
    title="Terminal, shells locais e tmux"
    description="Combine abas SSH remotas com shells locais, painéis divididos mistos e sessões resilientes do tmux."
    href="/pt-BR/docs/anyterm/terminal-and-tmux"
    icon="terminal"
  />
  <DocsCard
    title="Área de trabalho remota (RDP e VNC)"
    description="Tunele sessões VNC ou RDP por uma conexão SSH salva sem abrir uma porta local em escuta."
    href="/pt-BR/docs/anyterm/remote-desktop"
    icon="monitor"
  />
</DocsCardGrid>
