---
title: "Primeira conexão SSH no AnyTerm"
description: "Crie um host, escolha autenticação por senha, chave SSH, ssh-agent ou OTP, valide a impressão digital da chave do servidor e confirme o acesso remoto."
outline: [2, 3]
---

# Primeira conexão SSH

Com o AnyTerm instalado e o cofre local desbloqueado, você já pode abrir um shell PTY interativo real em qualquer servidor ao qual tenha autorização de acesso. Tenha em mãos o endereço do host, a porta SSH, o nome de usuário, as credenciais e a impressão digital esperada da chave do host, fornecidos pelo administrador ou pelo console da nuvem.

## Adicione um host e abra um shell

<DocsSteps>

### Crie o registro do host

Em **Hosts**, clique em **`+`** para cadastrar uma máquina. Escolha um nome fácil de reconhecer (por exemplo `Edge API`), defina opcionalmente um rótulo de ambiente ou tags e informe o hostname ou endereço IP real. Os endereços exibidos nas capturas são valores reservados de demonstração.

### Adicione uma conexão SSH e o método de autenticação

Vincule uma conexão **SSH**, defina a porta (padrão `22`) e informe o usuário. Escolha o método de autenticação aceito pelo servidor, teste ou salve o host e volte para **Hosts**.

<DocsFigure src="/anyterm/setup-en.webp" :crop="[606, 140, 1268, 1220]" alt="Configurações de SSH do Edge API" caption="Informe o endereço do host, a porta, o usuário e o método de autenticação. A porta 22 é o padrão do SSH." :width="2480" :height="1500" eager />

### Valide a impressão digital da chave do host

Clique em **SSH** no cartão do host. Na primeira conexão com um servidor, o AnyTerm pausa antes de enviar credenciais e exibe a impressão digital da chave do host (Trust on First Use). Compare a impressão digital completa com o registro confiável e aceite somente se forem idênticas. Cancele imediatamente em caso de divergência.

</DocsSteps>

Depois que você aceita a chave de um host, o AnyTerm grava a entrada no arquivo `known_hosts` dentro do diretório local de dados. Nas conexões seguintes, o AnyTerm bloqueia a tentativa com o erro `HOST_KEY_CHANGED` se o servidor apresentar outra chave, protegendo você contra interceptação silenciosa ou tráfego desviado.

## Métodos de autenticação SSH compatíveis

Você pode trocar ou combinar métodos de autenticação em cada conexão SSH sem duplicar o registro do host:

| Método | Como funciona | Quando usar |
| --- | --- | --- |
| **Senha** | Usa uma senha armazenada em um Keychain nomeado ou informada no momento da conexão. | Configuração rápida ou servidores que exigem login por senha |
| **Chave SSH salva** | Guarda uma chave privada importada dentro do cofre local criptografado do AnyTerm. | Manter chaves portáteis no cofre com atualização centralizada |
| **Arquivo de chave privada** | Lê diretamente do disco um arquivo OpenSSH ou PEM existente. Solicita a frase-senha caso não haja uma salva para desbloqueá-la. | Reaproveitar arquivos `~/.ssh/id_*` já existentes na máquina |
| **Agente SSH** | Conecta-se ao agente do sistema ou a um socket/named pipe personalizado. Liste identidades públicas para escolher uma chave específica ou deixe o AnyTerm testar as chaves disponíveis sem exportar a chave privada. | Chaves de hardware, YubiKeys, agente SSH do 1Password ou `ssh-agent` corporativo |
| **Keyboard-interactive e OTP** | Exibe juntas todas as etapas de desafio do servidor. Associe uma semente Base32 salva (TOTP SHA-1 de 6 dígitos com período de 30 segundos ou HOTP com contador configurável) e clique em **Use saved code**. | Bastions e servidores de produção que exigem códigos 2FA/MFA |

## Confirme o destino remoto

Logo após conectar, execute três comandos somente leitura em servidores Unix para confirmar exatamente o usuário, a máquina e o diretório de trabalho antes de alterar qualquer coisa:

```sh
whoami
hostname
pwd
```

<DocsFigure src="/anyterm/identity-en.webp" :crop="[360, 0, 1070, 630]" alt="Conferência do usuário e do diretório remotos" caption="Confirme se o usuário remoto, o hostname e o diretório de trabalho correspondem à máquina que você pretende acessar." :width="2480" :height="1500" />

Ao concluir uma conexão SSH ou um teste de conexão, o AnyTerm também executa uma consulta separada somente leitura para identificar o sistema operacional e a versão, atualizando o ícone no cartão do host para diferenciar distribuições Linux, macOS e Windows de imediato.

::: warning Confira a conta ativa antes de edições sensíveis
Um login bem-sucedido só confirma que as credenciais usadas são válidas naquele destino. Se `whoami` ou o cabeçalho do painel mostrar outra conta ou outro ambiente, feche a aba e selecione a conexão correta no cartão do host antes de executar comandos.
:::

## Próximos passos

Com o primeiro shell validado, organize rotas com várias contas ou abra um painel SFTP ao lado do terminal.

<DocsCardGrid :cols="2">
  <DocsCard
    title="Hosts, rotas de salto e encaminhamento de portas"
    description="Associe várias contas à mesma máquina, importe arquivos do OpenSSH ou PuTTY e encadeie servidores de salto."
    href="/pt-BR/docs/anyterm/hosts-and-routes"
    icon="server"
  />
  <DocsCard
    title="SFTP e edição de arquivos"
    description="Abra arquivos remotos ao lado do seu shell SSH ativo e edite configurações diretamente."
    href="/pt-BR/docs/anyterm/sftp"
    icon="folder"
  />
</DocsCardGrid>
