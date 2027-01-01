---
title: "Instalar o AnyTerm no macOS, Windows ou Linux"
description: "Baixe e instale o AnyTerm no macOS, Windows x64 ou Linux x86-64, conclua a configuração inicial do cofre e entenda como funcionam as atualizações assinadas opcionais."
outline: [2, 3]
---

# Instalação

O AnyTerm é distribuído como um aplicativo desktop nativo e leve construído com Rust e Tauri, sem empacotar um runtime do Chromium. Todos os recursos funcionam logo após a instalação, sem criar conta GEEKFUN nem inserir chave de licença.

## Pacotes por plataforma

Baixe os pacotes verificados na [página de downloads do GEEKFUN](/pt-BR/download#anyterm) ou em [GitHub Releases](https://github.com/geek-fun/AnyTerm/releases).

| Sistema operacional | Arquitetura | Formato do pacote | Assinatura e observações |
| --- | --- | --- | --- |
| <DocsPlatform name="macos" /> | Universal (`arm64` + `x86_64`) | `.dmg` | Assinado com Developer ID e notarizado; funciona em Macs com Apple Silicon e Intel |
| <DocsPlatform name="windows" /> | `x86_64` (64 bits) | `.exe` (NSIS) / `.msi` | Escolha apenas um formato de instalador para cada versão; Windows 10/11 com WebView2 |
| <DocsPlatform name="linux" /> | `x86_64` (64 bits) | `.deb`, `.rpm`, `.AppImage` | Debian/Ubuntu, Fedora/RHEL ou AppImage portátil usando o WebKitGTK do sistema |

## Instalar por sistema operacional

### macOS

<DocsSteps>

### Abra a imagem de disco universal

Clique duas vezes em `AnyTerm_*_universal.dmg` no Finder.

### Arraste o AnyTerm para Aplicativos

Mova o **AnyTerm** para a pasta **Aplicativos** para que a indexação do Spotlight, as permissões de Rede Local e as atualizações opcionais apontem para um caminho estável.

### Abra o app e libere o acesso à rede local

Inicie o **AnyTerm** a partir de **Aplicativos**. O pacote de lançamento é assinado com Developer ID e notarizado pela Apple. No macOS 15+, caso se conecte a servidores em uma LAN privada ou home lab, autorize o acesso à rede local quando o sistema perguntar (ou ative depois em **Ajustes do Sistema → Privacidade e Segurança → Rede Local**).

</DocsSteps>

### Windows

1. Baixe o instalador `.exe` (recomendado para instalações desktop de usuário único) ou o pacote `.msi` (para implantações corporativas gerenciadas).
2. Execute o instalador e siga as instruções na tela. Mantenha sempre o mesmo tipo de instalador ao atualizar para evitar entradas duplicadas.
3. Abra o **AnyTerm** pelo menu Iniciar. Se houver distribuições do Windows WSL instaladas na máquina, o AnyTerm as detecta automaticamente para abrir abas de terminal local.

### Linux

Escolha o formato adequado à sua distribuição e substitua o curinga pelo arquivo baixado:

::: code-group

```bash [Debian / Ubuntu (.deb)]
sudo apt install ./AnyTerm_*_amd64.deb
```

```bash [Fedora / RHEL (.rpm)]
sudo dnf install ./AnyTerm-*.x86_64.rpm
```

```bash [AppImage (Portátil)]
chmod +x ./AnyTerm_*_amd64.AppImage
./AnyTerm_*_amd64.AppImage
```

:::

Os pacotes `.deb` e `.rpm` registram automaticamente um atalho no menu de aplicativos do sistema.

## Primeira execução

Ao abrir o aplicativo pela primeira vez, o AnyTerm guia você na criação do cofre local de credenciais criptografado antes de salvar qualquer segredo de servidor.

<DocsFigure src="/anyterm/vault-en.webp" :crop="[568, 173, 848, 854]" alt="Opções de desbloqueio Standard e Hardened" caption="Escolha o modo Standard para desbloqueio pelo chaveiro do sistema ou o modo Hardened para exigir sua senha mestra a cada inicialização." :width="1984" :height="1200" eager />

<DocsSteps>

### Escolha o modo de desbloqueio do cofre

Selecione **Standard** para desbloquear automaticamente pelo chaveiro do sistema ao abrir o app, ou **Hardened** para exigir sua senha mestra a cada inicialização e após bloqueio por inatividade. Nos dois modos, você define ou gera uma senha mestra e baixa uma **Recovery Key** separada.

### Importe hosts existentes ou adicione manualmente

Abra **Hosts**. Se você já mantém aliases SSH em `~/.ssh/config`, sessões do PuTTY ou uma exportação do AnyTerm, clique em **+ → Import hosts** para pré-visualizar os registros sem alterar `~/.ssh/config`. Caso contrário, clique em **+** para cadastrar o primeiro host manualmente.

### Escolha o tema e o idioma

Abra **Settings** para alternar entre os temas Claro, Escuro ou Sistema, e entre os idiomas inglês e chinês simplificado.

</DocsSteps>

## Atualizações assinadas opcionais

Por padrão, o AnyTerm não faz verificações silenciosas de atualização em segundo plano. Quando quiser buscar uma versão nova do aplicativo, abra **Settings → About** e ative a verificação de atualizações. O atualizador valida os metadados assinados da release (`latest.json` e assinaturas `.sig` no GitHub Releases) antes de instalar.

::: tip Locais do diretório de dados
O AnyTerm guarda seu banco de dados local (`anyterm.db`), o cofre criptografado (`vault.snap`, `vault.meta.json`) e o arquivo `known_hosts` no diretório de dados de aplicativos do sistema:
- **macOS**: `~/Library/Application Support/club.geekfun.anyterm/`
- **Windows**: `%APPDATA%\club.geekfun.anyterm\`
- **Linux**: `~/.local/share/club.geekfun.anyterm/`
:::

## Próximos passos

<DocsCardGrid :cols="2">
  <DocsCard
    title="Configurar o cofre de credenciais"
    description="Entenda as garantias de segurança dos modos Standard e Hardened, senhas mestras e verificação da Recovery Key."
    href="/pt-BR/docs/anyterm/credential-vault"
    icon="shield"
  />
  <DocsCard
    title="Abrir sua primeira conexão SSH"
    description="Configure a autenticação SSH, valide a impressão digital do host e confirme o login remoto."
    href="/pt-BR/docs/anyterm/first-ssh-connection"
    icon="terminal"
  />
</DocsCardGrid>
