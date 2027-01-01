---
title: "Cofre local de credenciais e recuperação no AnyTerm"
description: "Configure os modos de desbloqueio Standard ou Hardened, gerencie senhas mestras e Recovery Keys e entenda como o AnyTerm guarda segredos localmente no Stronghold."
outline: [2, 3]
---

# Cofre de credenciais

O AnyTerm armazena senhas salvas, chaves privadas SSH, frases-senha de chaves, sementes de códigos de uso único e chaves de API de provedores de IA dentro de um cofre Stronghold local criptografado. Os metadados de conexão ficam separados no SQLite e guardam apenas referências, não cópias dos segredos. Assim, ao atualizar um Keychain, todas as conexões vinculadas a ele passam a usar o valor novo.

Configurar o cofre, definir uma senha mestra e gerar uma Recovery Key não exigem conta GEEKFUN nem assinatura.

## Modos de desbloqueio Standard e Hardened

Escolha o modo que melhor equilibra praticidade e política de bloqueio da sua estação de trabalho:

| Modo | Ao abrir o aplicativo | Ao bloquear a tela ou após 5 minutos sem usar credenciais |
| --- | --- | --- |
| **Standard** | Tenta usar o chaveiro do sistema uma vez para desbloquear automaticamente. O sistema operacional pode pedir sua autorização. | Permanece desbloqueado por padrão; ainda assim, você pode ativar o bloqueio automático em Settings. |
| **Hardened** | Solicita sua senha mestra toda vez que o AnyTerm é iniciado. | Bloqueia automaticamente; é necessário digitar a senha mestra novamente para desbloquear. |

<DocsFigure src="/anyterm/vault-en.webp" :crop="[568, 173, 848, 854]" alt="Opções de desbloqueio Standard e Hardened" caption="Ambos os modos exigem uma senha mestra na criação de um novo cofre. Você pode revisar ou alterar o modo depois em Settings." :width="1984" :height="1200" eager />

Quando o cofre é bloqueado durante o uso, o desbloqueio automático pelo chaveiro do sistema não volta a disparar sozinho. Conexões, o Assistente de IA e clientes MCP locais nunca conseguem desbloquear um cofre fechado sem sua ação.

## Configure um cofre novo

<DocsSteps>

### Crie ou gere uma senha mestra

Todo cofre novo exige uma senha mestra entre 12 caracteres e 1.024 bytes UTF-8. Você pode digitar a sua ou deixar o campo em branco e clicar em **Generate master password**. Salve a senha gerada (incluindo os hifens) em um gerenciador de senhas antes de confirmar, pois o AnyTerm só a exibe durante a criação.

### Baixe a Recovery Key

Depois de criar o cofre, clique em **Download Recovery Key** e guarde o arquivo `.txt` em um local privado, separado do diretório de dados do cofre. Também é possível gerar uma chave posteriormente enquanto o cofre estiver desbloqueado.

### Revise ou altere o modo quando precisar

Abra **Settings → Credential vault** para conferir o modo ativo, o estado de bloqueio, a opção de bloqueio automático e o status da senha mestra. Clique em **Change mode** para alternar entre Standard e Hardened. Voltar para Standard mantém sua senha mestra como alternativa e desativa o bloqueio automático até que você o ative de novo.

</DocsSteps>

## Status da Recovery Key e recuperação no dispositivo

A **Recovery Key** desbloqueia um cofre criptografado **existente** no mesmo dispositivo caso você esqueça a senha mestra. Ela não contém seus segredos salvos e não restaura arquivos apagados.

| Status em Settings | Significado e ação recomendada |
| --- | --- |
| **Not downloaded** | Ainda não existe uma Recovery Key para este cofre. Baixe uma enquanto o cofre estiver desbloqueado. |
| **Downloaded** | O AnyTerm salvou um arquivo de chave neste dispositivo na data exibida. O app não monitora se você moveu ou apagou esse arquivo depois. |
| **Configured** | Há uma Recovery Key registrada, mas sem registro de data de download neste dispositivo. Use **Verify file** para confirmar se o seu backup corresponde ao cofre. |

- **Verify file** confere se o arquivo `.txt` corresponde ao cofre ativo sem alterar senha, modo ou chave.
- **Replace key** gera uma chave totalmente nova caso você perca o arquivo antigo enquanto o cofre ainda estiver desbloqueado. O novo arquivo precisa ser salvo sem erros antes que a chave anterior seja invalidada.
- **Use Recovery Key** (com o cofre bloqueado) permite definir uma nova senha mestra usando o arquivo `.txt` correspondente e coloca o dispositivo no modo Hardened.

::: warning Trate a Recovery Key como um segredo mestre
Quem tiver acesso ao arquivo `.txt` da Recovery Key junto com os arquivos locais do cofre (`vault.snap` e `vault.meta.json`) consegue descriptografar as credenciais salvas. Guarde a Recovery Key separada dos backups da máquina e do diretório do cofre.
:::

## Arquivos locais e troca de computador

O AnyTerm gerencia quatro arquivos em conjunto no diretório de dados do aplicativo (`~/Library/Application Support/club.geekfun.anyterm/` no macOS, `%APPDATA%\club.geekfun.anyterm\` no Windows e `~/.local/share/club.geekfun.anyterm/` no Linux):

| Arquivo | Finalidade |
| --- | --- |
| `anyterm.db` | Banco SQLite que armazena hosts, conexões, rotas, rótulos e referências de credenciais |
| `vault.snap` | Snapshot criptografado do Stronghold que contém os segredos salvos |
| `vault.meta.json` | Identidade do cofre, slots de chaves encapsuladas dos métodos de desbloqueio e estado atômico de recuperação |
| `vault.lock` | Arquivo de trava que impede gravações concorrentes |

Nunca edite esses arquivos manualmente e mantenha `vault.snap` e `vault.meta.json` sempre juntos.

Ao migrar para outra máquina, **Export hosts** grava um arquivo JSON unificado com configurações de hosts, tags, grupos, rótulos de sistema operacional e rotas de salto, excluindo intencionalmente senhas, chaves privadas e sementes OTP. Garanta que você ainda tem acesso às credenciais originais antes de formatar um computador antigo, pois entrar em uma conta não recupera dados locais de um cofre perdido.

## Próximos passos

<DocsCardGrid :cols="2">
  <DocsCard
    title="Hosts e servidores de salto"
    description="Importe configurações do OpenSSH ou PuTTY e vincule Keychains salvos por protocolo."
    href="/pt-BR/docs/anyterm/hosts-and-routes"
    icon="server"
  />
  <DocsCard
    title="Solução de problemas"
    description="Resolva falhas de desbloqueio pelo chaveiro, alertas de cofre bloqueado e erros de autenticação."
    href="/pt-BR/docs/anyterm/troubleshooting"
    icon="wrench"
  />
</DocsCardGrid>
