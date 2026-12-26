---
title: "AnyTerm | Hosts e servidores de salto"
description: "Associe várias contas à mesma máquina. Para acessar uma rede privada, verifique a rota ou o servidor de salto autorizado."
outline: [2, 3]
---

# Hosts e servidores de salto

Associe várias contas à mesma máquina. Para acessar uma rede privada, verifique a rota ou o servidor de salto autorizado.

## Importe as conexões

1. Em **Hosts → + → Import hosts**, visualize um arquivo JSON do AnyTerm, aliases do OpenSSH ou uma exportação do PuTTY. Confira os endereços antes de selecionar as entradas.
2. Inclua os servidores de salto usados no caminho. Revise os caminhos das chaves locais e vincule as credenciais. Confira as opções do OpenSSH sem suporte.
3. Abra o host pelo nome e adicione outras contas ou protocolos de desktop. Use rótulos como implantação e consulta para distinguir conexões.

<DocsFigure src="/anyterm/connections-en.webp" :crop="[480, 205, 1024, 790]" alt="Contas e protocolos do host" caption="A mesma máquina tem conexões SSH e VNC com configurações independentes." :width="1984" :height="1200" eager />

## Confira a rota

Selecione as conexões SSH salvas na ordem em que serão usadas. Confira a identidade de cada salto e verifique a conta de destino em **Sessions** antes de executar um comando.

Entrar no servidor de salto não concede acesso ao destino. Se apenas a última etapa falhar, verifique as credenciais da máquina final.

## Guias relacionados

<div class="docs-section-links">

- [Primeira conexão SSH](/pt-BR/docs/anyterm/first-ssh-connection)
- [Área de trabalho remota](/pt-BR/docs/anyterm/remote-desktop)

</div>
