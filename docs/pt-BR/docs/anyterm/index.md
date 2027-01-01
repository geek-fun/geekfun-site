---
title: "Documentação do AnyTerm | Guias de SSH, SFTP, Área de Trabalho Remota e MCP"
description: "Documentação completa do AnyTerm v0.1.0 para macOS, Windows e Linux: instale o aplicativo nativo, proteja credenciais no cofre local, conecte-se via SSH, SFTP, RDP ou VNC e controle o acesso de agentes de IA."
outline: [2, 3]
---

# Documentação do AnyTerm

O AnyTerm é um espaço de trabalho remoto nativo e de código aberto construído com Rust e Tauri para macOS, Windows e Linux. Ele reúne terminais SSH, shells locais (incluindo Windows WSL), edição de arquivos via SFTP, áreas de trabalho remotas RDP e VNC, monitoramento de hosts, cofre local de credenciais criptografado e controle granular para agentes de IA em uma única janela.

Todos os recursos incluídos no AnyTerm funcionam localmente sob a licença Apache 2.0, sem conta GEEKFUN, sem assinatura e sem telemetria.

## Como o AnyTerm organiza o trabalho remoto

Antes de cadastrar o primeiro servidor, vale conhecer como os quatro elementos principais do espaço de trabalho se relacionam:

| Conceito | O que armazena | Onde fica salvo |
| --- | --- | --- |
| **Host** | Uma máquina lógica: nome de exibição, endereço, sistema operacional detectado, rótulo de ambiente e tags. | Salvo no SQLite local (`anyterm.db`) |
| **Conexão** | Um protocolo e uma conta nesse host: contas SSH, rotas de salto, encaminhamento de portas e perfis RDP ou VNC. | Vinculada a um host; um único host pode ter várias conexões |
| **Chaveiro (Keychain)** | Segredos nomeados e reutilizáveis: senhas, chaves privadas SSH, frases-senha de chaves e sementes TOTP/HOTP. | Criptografado no cofre Stronghold local (`vault.snap`) |
| **Sessão** | Uma aba ativa ou painel dividido (terminal SSH, shell local, arquivos SFTP ou área de trabalho RDP/VNC). | Ativa em memória; o layout pode ser restaurado sem reexecutar comandos |

<DocsFigure src="/anyterm/files-en.webp" alt="Painéis SSH e SFTP do Edge API" caption="Um mesmo host pode abrir terminais SSH, listas de arquivos SFTP e áreas de trabalho remotas lado a lado em painéis redimensionáveis." :width="2480" :height="1500" eager />

As capturas nestes guias usam hosts de demonstração e diretórios fictícios. Confira sempre a conta efetiva, o selo de ambiente e o endereço no cabeçalho da sua janela antes de alterar arquivos ou executar comandos.

## Primeiros passos

Comece instalando o pacote nativo, configurando seu cofre local e validando o primeiro acesso SSH.

<DocsCardGrid :cols="2">
  <DocsCard
    title="Instalação"
    description="Instale o DMG universal assinado para macOS, o instalador x64 do Windows ou o pacote Linux e configure atualizações opcionais."
    href="/pt-BR/docs/anyterm/installation"
    icon="download"
  />
  <DocsCard
    title="Primeira conexão SSH"
    description="Cadastre um host, escolha autenticação por senha, chave, agente ou OTP, valide a impressão digital do host e confirme o login."
    href="/pt-BR/docs/anyterm/first-ssh-connection"
    icon="terminal"
  />
  <DocsCard
    title="Cofre de credenciais"
    description="Compare os modos de desbloqueio Standard e Hardened, gere uma senha mestra e guarde sua Recovery Key com segurança."
    href="/pt-BR/docs/anyterm/credential-vault"
    icon="shield"
  />
  <DocsCard
    title="Hosts e servidores de salto"
    description="Importe do OpenSSH ou PuTTY, associe várias contas e protocolos a um host, encadeie servidores de salto e encaminhe portas."
    href="/pt-BR/docs/anyterm/hosts-and-routes"
    icon="server"
  />
</DocsCardGrid>

## Trabalho remoto

Com hosts e rotas salvos, combine terminais, edição de arquivos, áreas de trabalho remotas e métricas em tempo real no mesmo espaço de trabalho.

<DocsCardGrid :cols="2">
  <DocsCard
    title="Terminal e tmux"
    description="Inspecione blocos de saída de comandos, abra shells locais e WSL, ajuste fontes e retome sessões remotas validadas do tmux."
    href="/pt-BR/docs/anyterm/terminal-and-tmux"
    icon="code"
  />
  <DocsCard
    title="SFTP e edição de arquivos"
    description="Navegue por diretórios ao lado do SSH, clique em caminhos do terminal para editar arquivos remotamente e evite destinos trocados."
    href="/pt-BR/docs/anyterm/sftp"
    icon="folder"
  />
  <DocsCard
    title="Área de trabalho remota"
    description="Conecte-se via RDP ou VNC diretamente ou por túnel SSH com fixação de certificado TLS, modo somente visualização e envio de arquivos pela área de transferência."
    href="/pt-BR/docs/anyterm/remote-desktop"
    icon="monitor"
  />
  <DocsCard
    title="Monitoramento"
    description="Acompanhe tendências de CPU, memória, disco e rede em uma lista de hosts SSH sem abrir um shell para cada máquina."
    href="/pt-BR/docs/anyterm/monitoring"
    icon="zap"
  />
</DocsCardGrid>

## IA e acesso

Os recursos de IA são totalmente opcionais. Ao ativá-los, as credenciais permanecem no cofre local e cada comando ou edição de arquivo continua sob seu controle.

<DocsCardGrid :cols="2">
  <DocsCard
    title="Assistente de IA"
    description="Configure seu próprio provedor de modelos, revise trechos filtrados do terminal, compacte o contexto e bloqueie padrões perigosos."
    href="/pt-BR/docs/anyterm/assistant"
    icon="sparkles"
  />
  <DocsCard
    title="Permissões do MCP"
    description="Conecte Claude Code, Codex ou Cursor via stdio local, restrinja permissões por host, aprove comandos e assuma o controle de terminais ativos."
    href="/pt-BR/docs/anyterm/mcp"
    icon="lock"
  />
  <DocsCard
    title="Solução de problemas"
    description="Diagnostique timeouts, bloqueios de Rede Local no macOS, chaves de host alteradas, bloqueios do cofre, divergências de SFTP e erros do MCP."
    href="/pt-BR/docs/anyterm/troubleshooting"
    icon="wrench"
  />
</DocsCardGrid>

[Baixar AnyTerm](/pt-BR/download#anyterm) · [GitHub](https://github.com/geek-fun/AnyTerm)
