---
title: "Solução de problemas do AnyTerm | SSH, Cofre, Área de Trabalho e MCP"
description: "Diagnostique timeouts de SSH, bloqueios de Rede Local no macOS, erros HOST_KEY_CHANGED, bloqueios do cofre, divergências de destino no SFTP, recuperação do tmux e falhas na ponte MCP."
outline: [2, 3]
---

# Solução de problemas

Quando um fluxo remoto falha, comece pela última etapa que funcionou. Alcance de rede, verificação de chave de host, autenticação de conta, desbloqueio do cofre, integração de shell e permissões do MCP apresentam sintomas distintos.

<DocsFigure src="/anyterm/hosts-en.webp" alt="Cartões de hosts salvos com conexões SSH, RDP e VNC" caption="Confira o endereço do host ativo, a conta, o selo de ambiente e a rota antes de investigar camadas mais profundas." :width="2480" :height="1500" eager />

## Erros de conexão e autenticação

| Sintoma | Causa provável | O que verificar e fazer |
| --- | --- | --- |
| **Connection timed out / No route to host** | Endereço ou porta incorretos, VPN ou servidor de salto indisponível, ou privacidade de Rede Local do macOS bloqueando tráfego LAN. | Confira o hostname, a porta (`22` SSH, `3389` RDP, `5900` VNC) e a VPN ou o servidor de salto. No macOS 15+, abra **Ajustes do Sistema → Privacidade e Segurança → Rede Local** e garanta que o AnyTerm esteja permitido. |
| **Recusa por `HOST_KEY_CHANGED`** | Servidor reinstalado, chave de host rotacionada ou tráfego interceptado. | Cancele primeiro. Confirme a nova impressão digital com o administrador do servidor por outro canal confiável. Somente após confirmar, remova a entrada antiga desse host em `known_hosts` no diretório de dados do AnyTerm e reconecte. |
| **Falha de autenticação** | Usuário incorreto, Keychain incompatível, frase-senha errada da chave ou ausência de resposta OTP/desafio. | Confira o usuário na conexão. Diferencie a frase-senha de uma chave privada criptografada da senha de login remoto. Ao usar servidor de salto, teste o bastion e o destino final separadamente. |
| **Cofre bloqueado / falha ao desbloquear pelo chaveiro** | O chaveiro do sistema negou acesso automático ou o bloqueio por inatividade do modo Hardened foi acionado. | Abra **Settings → Credential vault** para tentar o desbloqueio pelo sistema novamente ou informe sua senha mestra. Se esqueceu a senha mestra no mesmo dispositivo, use **Use Recovery Key** com o arquivo `.txt` correspondente enquanto `vault.snap` e `vault.meta.json` estiverem presentes. |

::: info Locais do diretório de dados e de `known_hosts`
O AnyTerm armazena `known_hosts`, `anyterm.db`, `vault.snap` e `vault.meta.json` em:
- **macOS**: `~/Library/Application Support/club.geekfun.anyterm/`
- **Windows**: `%APPDATA%\club.geekfun.anyterm\`
- **Linux**: `~/.local/share/club.geekfun.anyterm/`
:::

## Problemas de terminal, SFTP e área de trabalho remota

| Sintoma | Causa provável | O que verificar e fazer |
| --- | --- | --- |
| **Lista Commands em Session activity fica vazia** | O shell remoto não emite marcadores OSC 7/133/633, ou um app em tela cheia/multiplexador os suprime. | Abra **Session activity → Settings** e mude de **Automatic** para **Bash 4.4+**, **Zsh**, **Fish** ou **PowerShell 7+**, depois abra uma nova aba SSH comum. Volte para **Automatic** se hooks temporários não-login deixarem de carregar ajustes de `.bash_profile` ou `.zprofile`. |
| **Files mostra o diretório errado ou alerta ao salvar** | O terminal entrou em uma sessão aninhada de `ssh`, `sudo -i` ou `docker exec` enquanto o SFTP ficou no host SSH externo. | Confira o cabeçalho de Files antes de gravar. Crie um host dedicado com rota de salto SSH para a máquina secundária em vez de redirecionar o SFTP por um shell aninhado. |
| **Aba de terminal perdida após desconexão** | Um shell comum encerrou com a queda da conexão ou o servidor reiniciou. | Abra **Session activity → tmux** e clique em **Refresh** para reconectar a uma sessão tmux ainda ativa. Lembre que **Restore and connect** reabre a geometria do layout e inicia shells comuns limpos sem reexecutar comandos. |
| **RDP/VNC bloqueado por pin de certificado ou pausado** | Rotação planejada de certificado no servidor, fechamento da rota SSH compartilhada ou alguém entrou no console físico. | Em rotação planejada, valide a nova impressão digital SHA-256 de forma independente, remova o pin antigo em **Certificates** e reconecte. Em caso de acesso no console local, combine com o usuário local antes de reconectar. |
| **Bordas, texto CJK ou emojis com largura desalinhada** | Falta de fonte com glifos extras ou programa remoto antigo esperando larguras Unicode legadas. | Escolha uma fonte monoespaçada Nerd Font ou Powerline em **Settings → Terminal settings**, ou troque de clusters de grafemas Unicode 15 para Unicode 15 sem agrupamento ou Unicode 6 e abra um novo painel. |

## Problemas do Assistente de IA e da ponte MCP

| Sintoma | Causa provável | O que verificar e fazer |
| --- | --- | --- |
| **Cliente MCP não consegue conectar ao AnyTerm** | O aplicativo desktop está fechado, a ponte está desativada ou o caminho de `mcp-serve` está errado. | Mantenha o AnyTerm aberto, confirme que **Agents → Client access** está ativado e verifique se `command` aponta para o executável realmente instalado com `["mcp-serve"]` como único argumento. |
| **Solicitação de agente recusada ou ignorada** | Falta de permissão no host, aba não compartilhada, bloqueio por **Command safety** ou **Revoke all access** ativo. | Inspecione a linha do tempo em **Agents → Activity**. Confirme se a capacidade do host está liberada, se a aba alvo está compartilhada, se o cofre está desbloqueado e se o acesso global de agentes não está pausado. |
| **Tarefa exibe `Outcome unknown`** | O canal SSH caiu ou um cancelamento ocorreu sem que o estado do comando remoto pudesse ser confirmado. | Verifique manualmente o processo, o log ou o arquivo remoto antes de repetir qualquer comando que modifique estado. |

## Reporte um bug com segurança

Se o problema continuar, abra uma issue em [GitHub Issues](https://github.com/geek-fun/AnyTerm/issues) incluindo:
- Versão do AnyTerm (em **Settings → About**) e sistema operacional
- Tipo de rota (SSH direto, servidor de salto, shell local/WSL, RDP/VNC direto ou tunelado, MCP)
- Etapa exata em que o comportamento divergiu e mensagem de erro sanitizada

Remova sempre senhas, chaves privadas, Recovery Keys, tokens de API, hostnames/IPs internos reais e logs brutos do terminal antes de publicar.

## Próximos passos

<DocsCardGrid :cols="2">
  <DocsCard
    title="Primeira conexão SSH"
    description="Revise o cadastro limpo de hosts, os métodos de autenticação e a verificação de impressão digital."
    href="/pt-BR/docs/anyterm/first-ssh-connection"
    icon="terminal"
  />
  <DocsCard
    title="Cofre de credenciais"
    description="Revise as regras dos modos Standard e Hardened, a verificação da Recovery Key e os arquivos locais."
    href="/pt-BR/docs/anyterm/credential-vault"
    icon="shield"
  />
</DocsCardGrid>
