---
title: "Áreas de trabalho remotas RDP e VNC no AnyTerm"
description: "Conecte-se a áreas de trabalho RDP e VNC diretamente ou via túnel SSH, fixe certificados TLS localmente, ative o modo somente visualização, destaque janelas e transfira arquivos por RDP."
outline: [2, 3]
---

# Área de trabalho remota

O AnyTerm executa clientes nativos em Rust para RDP (IronRDP) e VNC diretamente no aplicativo desktop. Você pode administrar servidores Windows via RDP ou telas compartilhadas de macOS e Linux via VNC na mesma barra de abas e nos mesmos painéis divididos dos seus shells SSH, sem gateway externo e sem conta GEEKFUN.

## Protocolos compatíveis e segurança

| Protocolo | Porta padrão | Autenticação e transporte compatíveis | Orientação de segurança |
| --- | --- | --- | --- |
| **RDP** | `3389` | TLS + Autenticação no Nível da Rede (CredSSP) com usuário ou `DOMAIN\user` e senha. | Segurança RDP legada, login somente via TLS e redirecionamento automático por broker ficam desativados. |
| **VNC** | `5900` | RFB 3.3 / 3.7 / 3.8, VeNCrypt 0.2 (`X509None`, `X509Vnc`), RSA-AES (`RA2`, `RA2r`, 256 bits) e `RSA-AES · Sign-in only` sobre SSH. | O VNC clássico não oferece criptografia nem certificado verificável; use-o apenas por rota SSH ou em rede isolada. |

## Inicie uma sessão de área de trabalho

<DocsSteps>

### Adicione a um host ou abra uma conexão rápida

Adicione **RDP · Remote desktop** ou **VNC · Screen sharing** diretamente a uma máquina em **Hosts** para salvar a rota e o vínculo de credenciais, ou escolha **New session → Remote desktop** para uma sessão avulsa.

### Escolha rota direta ou túnel via SSH

Use acesso direto quando a porta da área de trabalho estiver acessível na sua rede. Para alcançar uma sessão em loopback (`127.0.0.1`) em uma máquina remota sem expor a porta `3389` ou `5900`, vincule **Route** a uma conexão SSH salva. O AnyTerm abre um canal nessa conexão SSH sem abrir porta local em escuta e nunca faz fallback silencioso para conexão direta se a rota SSH estiver indisponível.

<DocsFigure src="/anyterm/desktop-en.webp" :crop="[550, 96, 896, 1037]" alt="Configurações de conexão rápida para RDP" caption="Configure rotas diretas ou tuneladas por SSH, credenciais, resolução inicial e o modo View only antes de conectar." :width="1984" :height="1200" eager />

### Valide o certificado ou a chave pública fixada

Antes de enviar credenciais por TLS ou VNC RSA-AES, o AnyTerm confere localmente a impressão digital SHA-256 exata do certificado folha ou da chave pública RFB. Compare a impressão digital completa com o administrador por um canal confiável e clique em **Trust and connect**. Os pins ficam vinculados a protocolo, rota, destino e porta; em uma rotação planejada de certificado, remova o pin antigo em **Certificates** e valide o novo ao reconectar.

</DocsSteps>

## Controles de tela, janelas e modo somente visualização

Depois de conectar, use a barra de ferramentas e **Desktop controls** (`⋯`) para trabalhar com conforto entre monitores e painéis divididos:

- **Captura de teclado**: Clique na tela para capturar as teclas, pressione <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>G</kbd> para liberar o foco ou use **Desktop controls** para enviar <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Delete</kbd>.
- **Escala e monitores**: Alterne entre **Fit** e **1:1**, navegue com a ferramenta de mão, escolha um único monitor em **All displays** (ou arraste **Select area…** quando o servidor não informar a geometria dos monitores) e alterne a tela cheia com <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Enter</kbd>.
- **Modo estrito View only**: Ative **View only** antes de conectar ou alterne durante a sessão quando estiver acompanhando a tela de um colega. O modo View only solta teclas pressionadas e bloqueia entrada de ponteiro, compartilhamento de área de transferência, captura de microfone e transferência de arquivos em todas as janelas vinculadas à sessão.
- **Janelas destacadas e Mini window**: Abra **Desktop controls → Move to window** para soltar uma janela independente, uma janela por monitor remoto ou uma **Mini window** sempre visível no topo. Use **Recover off-screen windows** ao desconectar um monitor externo, ou pressione <kbd>⌘</kbd>+<kbd>⇧</kbd>+<kbd>W</kbd> no macOS para fechar uma janela destacada em foco sem encerrar a sessão.
- **Diagnóstico em tempo real e atalhos do host**: Clique no indicador de latência na barra de status de 24 px para ver taxa de recebimento, taxa de quadros e tempo de ida e volta TCP direto. Pelo menu **Desktop controls**, abra SSH, Files ou Monitoring no mesmo host salvo sem interromper a área de trabalho ativa.

::: warning Rotas SSH compartilhadas e retomada do console local
Se outra pessoa entrar fisicamente na estação remota, o AnyTerm pausa a sessão e mantém o controle com o usuário local até que você reconecte explicitamente. Da mesma forma, antes de fechar uma aba SSH compartilhada, o AnyTerm lista todas as áreas de trabalho tuneladas, encaminhamentos de porta, painéis Files e compartilhamentos MCP que dependem dela.
:::

## Áudio, monitores, pastas e arquivos pela área de transferência no RDP

Antes de iniciar uma sessão RDP, abra **Displays, audio and folders** para habilitar redirecionamentos de dispositivos de forma seletiva:

| Configuração | Comportamento | Salva no perfil |
| --- | --- | --- |
| **Play remote audio here** | Reproduz o áudio remoto no seu dispositivo de saída local. | Sim |
| **Use all local monitors in full screen** | Solicita layout estendido em múltiplos monitores ao entrar em tela cheia com **All displays** selecionado. | Sim |
| **Share microphone** | Permite que aplicativos remotos usem seu microfone padrão com silenciamento rápido; suspende automaticamente quando a aba ou janela perde o foco. | Não |
| **Choose folder** | Monta um diretório local em `\\tsclient\Shared` com permissão de leitura, gravação e exclusão até desconectar. Escolha uma pasta dedicada apenas em servidores confiáveis. | Não |

Você também pode trocar texto e arquivos pela área de transferência do RDP (conforme a política de área de transferência do servidor):

- **Área de transferência de texto**: Clique em **Share text** para sincronização bidirecional de até `1 MiB` (Unicode no RDP, Latin-1 no VNC clássico). O compartilhamento pausa automaticamente quando a aba fica inativa e zera ao desconectar.
- **Enviar arquivos ou imagens**: Copie arquivos locais, pastas ou uma imagem (até 512 itens, `8 GiB` no total ou 16.777.216 pixels em imagens), clique em **Transfer → Send clipboard** (ou **Choose files…**) e cole no aplicativo remoto. Clique em **Stop sharing** ao concluir; ofertas também expiram após cinco minutos de inatividade ou na desconexão.
- **Receber arquivos**: Copie arquivos na máquina remota e clique em **Files available → Receive files**. O AnyTerm baixa os itens em uma pasta `AnyTerm-` separada dentro de Downloads e trata arquivos remotos como não confiáveis até sua verificação.

## Próximos passos

<DocsCardGrid :cols="2">
  <DocsCard
    title="Hosts e servidores de salto"
    description="Associe conexões SSH, RDP e VNC ao mesmo host e gerencie túneis SSH compartilhados."
    href="/pt-BR/docs/anyterm/hosts-and-routes"
    icon="server"
  />
  <DocsCard
    title="Solução de problemas"
    description="Resolva alterações de pin de certificado, falhas de autenticação NLA e quedas de túnel SSH."
    href="/pt-BR/docs/anyterm/troubleshooting"
    icon="wrench"
  />
</DocsCardGrid>
