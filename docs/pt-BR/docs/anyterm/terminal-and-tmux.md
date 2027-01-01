---
title: "Sessões de terminal, shells locais e recuperação com tmux no AnyTerm"
description: "Trabalhe em terminais SSH e WSL locais com xterm.js completo, inspecione blocos de saída de comandos com integração de shell, ajuste fontes e retome sessões remotas do tmux."
outline: [2, 3]
---

# Terminal e tmux

Cada painel de terminal no AnyTerm executa uma sessão PTY interativa completa baseada em `xterm.js`, com suporte a programas em tela cheia (`vim`, `neovim`, `htop`, `btop`, `less`, `man`), cores, preenchimento com Tab, busca, rascunhos de comando por painel e atalhos de teclado configuráveis.

Você pode combinar sessões SSH, terminais locais, arquivos SFTP e áreas de trabalho RDP ou VNC em uma única barra global de abas e em painéis divididos redimensionáveis (`SSH + Files`, `SSH + RDP`, `Local + Remote`), trocando, maximizando ou destacando painéis sem derrubar conexões ativas.

## Shells locais e Windows WSL

Além das abas SSH remotas, abra shells locais diretamente em **New session** para rodar scripts locais, comandos Git ou ferramentas de contêiner no mesmo espaço de trabalho dividido. No Windows, o AnyTerm detecta automaticamente as distribuições WSL instaladas para abrir um shell WSL ao lado de painéis SSH de produção sem trocar de aplicativo.

## Inspecione resultados de comandos com integração de shell

Abra **Session activity** ao lado de Find em um painel SSH para analisar blocos de comandos recentes, tempo de execução e códigos de saída.

<DocsSteps>

### Escolha o modo de integração de shell

Abra **Session activity → Settings → Shell on this host**. Por padrão, **Automatic** preserva seu shell de login normal e lê marcadores OSC 7, 133 e 633 já emitidos. Se a lista **Commands** permanecer vazia, mude para **Bash 4.4+**, **Zsh**, **Fish** ou **PowerShell 7+** (`pwsh`) e abra uma nova aba SSH comum.

### Revise blocos de comandos e saídas

Execute um comando e abra **Commands**. Selecione o painel ativo para ver até 100 blocos de comandos recentes com duração, status de saída e um trecho delimitado da saída visível. Clique em qualquer caminho Unix reconhecido (como `/tmp/build.log` ou `./src/main.rs:21`) para abri-lo diretamente no editor SFTP remoto.

<DocsFigure src="/anyterm/activity-en.webp" :crop="[664, 228, 1152, 1044]" alt="Falha na verificação de integridade em Session activity" caption="Os blocos de comandos registram status de saída e duração. Clique em Review with AI em um bloco com falha para preparar um trecho filtrado." :width="2480" :height="1500" eager />

### Use sugestões de histórico por host

Com o histórico de comandos ativado em um prompt integrado, digite pelo menos dois caracteres visíveis para ver sugestões baseadas nos comandos recentes e frequentes daquele host salvo. Pressione <kbd>Alt</kbd>+<kbd>Seta direita</kbd> (<kbd>Option</kbd>+<kbd>Seta direita</kbd> no macOS) ou clique na sugestão para aceitá-la, ou pressione <kbd>Escape</kbd> para dispensar.

</DocsSteps>

::: info Como funcionam os hooks temporários de shell
Selecionar um shell explícito (**Bash 4.4+**, **Zsh**, **Fish** ou **PowerShell 7+**) inicia um shell interativo não-login com hooks temporários sem alterar seus arquivos de inicialização. Por ser não-login, entradas de `PATH` definidas apenas em `.bash_profile`, `.zprofile` ou blocos `status is-login` do Fish podem não ser carregadas. Escolha **Automatic** para manter o ambiente de login normal, ou **Off** para desativar marcadores, sugestões e links clicáveis de caminhos naquele host.
:::

## Personalize a renderização do terminal e a entrada em CLIs de IA

Abra **Settings → Terminal settings** para ajustar legibilidade e compatibilidade com CLIs interativas:

- **Fontes e símbolos Nerd Font**: Selecione qualquer fonte monoespaçada instalada no computador (incluindo fontes Nerd Font ou Powerline) e visualize o espaçamento na hora. As mudanças entram em vigor nos painéis abertos sem reconectar.
- **Contraste e paletas de cores**: Mantenha o contraste mínimo em `1` para preservar as cores originais do tema ou aumente o valor para facilitar a leitura de cores ANSI esmaecidas. Paletas importadas ficam disponíveis separadamente para os temas claro e escuro.
- **Modo de largura Unicode**: Novos terminais usam clusters de grafemas Unicode 15 para texto CJK e emojis. Se um programa remoto antigo esperar larguras legadas, mude para Unicode 15 sem agrupamento ou Unicode 6 e abra um novo painel.
- **Realce de entrada**: Ative **Highlight commands as I type** em **Session activity → Settings** para colorir entradas digitadas em prompts reconhecidos.
- **Prompts multilinha para CLIs de IA**: Ao usar Claude Code, Codex CLI ou Gemini CLI com bracketed paste ativo, pressione <kbd>Shift</kbd>+<kbd>Enter</kbd> para inserir uma quebra de linha sem enviar o comando. Para comandos mais extensos, escreva em **Command Mode**, revise o texto e clique em **Insert**.

## Mantenha tarefas longas ativas com tmux

Shells comuns se encerram quando o transporte SSH cai. Para compilações demoradas, migrações ou agentes de código remotos, execute a tarefa dentro do `tmux` no servidor:

1. Verifique se o `tmux` está instalado no host remoto.
2. Abra **Session activity → tmux** e clique em **New tmux session** (ou clique em **Refresh** e depois em **Attach** em uma sessão existente sem desconectar outros clientes).
3. Com os atalhos padrão do tmux, pressione <kbd>Ctrl</kbd>+<kbd>B</kbd> e depois <kbd>D</kbd> para desconectar mantendo o processo em execução.

<DocsFigure src="/anyterm/tmux-en.webp" :crop="[660, 410, 1160, 680]" alt="Sessão do tmux desconectada chamada build" caption="Atualize a lista remota do tmux após reconectar e clique em Attach para retomar exatamente a mesma sessão." :width="2480" :height="1500" />

Antes de reconectar, o AnyTerm valida o PID do servidor tmux remoto, o ID da sessão e o carimbo de criação para nunca se reconectar silenciosamente a um nome de sessão reutilizado. Se uma conexão cair de forma inesperada, o AnyTerm tenta uma reconexão automática para uma aba tmux intacta, salvo se você tiver alterado o endereço, a rota ou as credenciais salvas.

## Restaure o layout ao reiniciar

Quando você abre o AnyTerm novamente, **Restore and connect** em **Hosts** recompõe sua barra de abas anterior, as divisões mistas, as proporções dos painéis e o foco:

- **Sessões tmux validadas** se reconectam automaticamente.
- **Shells comuns** iniciam limpos e exibem um botão explícito **Return to directory** quando um diretório validado foi registrado, sem executar comandos de shell automaticamente a partir de um snapshot.
- **Limites de segurança**: O snapshot local de layout exclui segredos, histórico de rolagem, conteúdo da área de transferência, quadros de área de trabalho remota e compartilhamentos MCP ativos. Áreas de trabalho remotas encerradas por alguém no console local nunca são reconectadas automaticamente. Clique em **Discard** para descartar o snapshot, ou desative a restauração ao iniciar em **Session activity → Settings**.

## Próximos passos

<DocsCardGrid :cols="2">
  <DocsCard
    title="SFTP e edição de arquivos"
    description="Acompanhe o diretório do terminal em um painel SFTP dividido e edite arquivos com segurança."
    href="/pt-BR/docs/anyterm/sftp"
    icon="folder"
  />
  <DocsCard
    title="Assistente de IA"
    description="Envie um bloco filtrado de comando com falha para o seu modelo configurado e analise as correções sugeridas."
    href="/pt-BR/docs/anyterm/assistant"
    icon="sparkles"
  />
</DocsCardGrid>
