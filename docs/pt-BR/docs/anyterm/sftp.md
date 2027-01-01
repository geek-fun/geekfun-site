---
title: "Navegador de arquivos SFTP e editor remoto no AnyTerm"
description: "Navegue por diretórios remotos ao lado de um terminal SSH, edite arquivos remotos com verificação de conflitos, transfira arquivos diretamente e evite destinos trocados."
outline: [2, 3]
---

# SFTP e edição de arquivos

O AnyTerm abre um painel SFTP diretamente sobre sua conexão SSH já autenticada, permitindo inspecionar logs, editar arquivos de configuração de serviços e transferir arquivos lado a lado com o shell ativo sem precisar configurar um cliente FTP separado.

## Navegue e edite um arquivo remoto

<DocsSteps>

### Abra Files ao lado do terminal SSH

Em uma aba SSH conectada, abra o menu de divisão e escolha **Open Files alongside** (ou abra Files pelo cartão do host ou pelo menu **Desktop controls** de uma área de trabalho remota). O servidor remoto precisa estar com o subsistema SFTP ativado.

### Confirme o cabeçalho de destino e navegue

Confira a conta efetiva, o destino e o caminho exibidos acima da lista de diretórios antes de ler ou alterar arquivos. Com a integração de shell ativa, Files acompanha automaticamente as mudanças de diretório do painel SSH pareado, e clicar em um caminho Unix na saída do terminal (como `/tmp/build.log` ou `./src/main.rs:21`) abre o arquivo direto no editor remoto.

<DocsFigure src="/anyterm/files-en.webp" alt="Lista de arquivos SFTP no Edge API" caption="O cabeçalho de Files sempre mostra a conta SFTP real e o diretório ao lado do painel do terminal." :crop="[1208, 154, 1272, 1280]" :width="2480" :height="1500" eager />

### Edite, salve e acompanhe transferências

Clique em qualquer arquivo de texto para abri-lo no editor remoto integrado, faça a alteração e salve. Reabra ou verifique o arquivo pelo shell para confirmar o resultado. Em envios e downloads, abra **Transfers** para acompanhar o progresso, cancelar tarefas em andamento ou resolver conflitos de nome.

<DocsFigure src="/anyterm/editor-en.webp" :crop="[420, 130, 1640, 1240]" alt="Edição de README.md no Edge API" caption="Confira o caminho remoto completo e a conta no topo do editor antes de salvar as alterações." :width="2480" :height="1500" />

</DocsSteps>

Você também pode desativar o acompanhamento automático de diretórios em **Session activity → Settings** se preferir manter Files fixo em uma pasta de logs ou configurações enquanto circula livremente no shell.

## Segurança de destino quando o shell muda de contexto

Como o SFTP sempre opera sobre a conexão SSH externa, o shell e o painel SFTP podem apontar para lugares diferentes se você entrar em outra máquina ou contêiner dentro do terminal:

- **SSH aninhado, `sudo -i` ou `docker exec`**: Iniciar outro login ou entrar em um contêiner muda o que aparece no prompt, mas o canal SFTP continua apontando para o host SSH e a conta de login originais.
- **Proteção automática contra divergência**: Quando a integração de shell detecta um destino não verificado ou conflitante, o AnyTerm pausa o acompanhamento automático de diretórios e exibe um alerta antes de gravar para evitar envio ou sobrescrita no host errado.
- **Abertura do destino correto**: Para editar arquivos dentro de um servidor secundário, cadastre-o como um host próprio com uma rota de salto SSH em vez de tentar redirecionar o SFTP por dentro de um shell aninhado.

::: warning Cuidado com edições remotas concorrentes
Se outro operador ou processo alterar um arquivo no servidor enquanto ele estiver aberto no editor, recarregue e compare as duas versões antes de salvar para não sobrescrever mudanças alheias. Depois de uma transferência interrompida com resultado incerto, confira o tamanho e o conteúdo do arquivo remoto antes de tentar novamente.
:::

## Próximos passos

<DocsCardGrid :cols="2">
  <DocsCard
    title="Terminal e tmux"
    description="Ative os marcadores de shell para que Files acompanhe diretórios e abra caminhos clicáveis do terminal."
    href="/pt-BR/docs/anyterm/terminal-and-tmux"
    icon="terminal"
  />
  <DocsCard
    title="Hosts e servidores de salto"
    description="Configure rotas explícitas de salto SSH quando precisar de acesso SFTP a hosts em redes privadas."
    href="/pt-BR/docs/anyterm/hosts-and-routes"
    icon="server"
  />
</DocsCardGrid>
