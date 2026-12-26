---
title: "AnyTerm | Instalação"
description: "Escolha o instalador do seu sistema e configure o cofre no primeiro acesso. Você pode usar o SSH sem uma conta GEEKFUN."
outline: [2, 3]
---

# Instalação

Escolha o instalador do seu sistema e configure o cofre no primeiro acesso. Você pode usar o SSH sem uma conta GEEKFUN.

[Baixar AnyTerm](/pt-BR/download#anyterm) · [GitHub Releases](https://github.com/geek-fun/AnyTerm/releases)

## Instale o aplicativo

- **macOS** · Abra o `.dmg` universal e arraste o AnyTerm para Aplicativos. Abra o app nessa pasta. O pacote atende a Macs com chip Apple ou Intel.
- **Windows x64** · Execute o `.exe` ou use o `.msi` em uma implantação gerenciada. Basta um dos instaladores para cada versão.
- **Linux x86-64** · Escolha `.deb` para Debian ou Ubuntu e `.rpm` para Fedora ou RHEL. Para usar o AppImage, permita a execução nas propriedades do arquivo.

<DocsFigure src="/anyterm/vault-en.webp" :crop="[568, 173, 848, 854]" alt="Opções de desbloqueio do cofre" caption="A tela inicial permite escolher o método de desbloqueio neste dispositivo." :width="1984" :height="1200" eager />

## Primeira execução

Escolha como desbloquear o cofre. Guarde a senha mestra e a chave de recuperação em locais separados antes de cadastrar credenciais de produção.

Abra **Hosts**. Caso já tenha uma configuração OpenSSH, use **Import hosts** para conferir as entradas. Também é possível adicionar a primeira conexão manualmente.

## Guias relacionados

<div class="docs-section-links">

- [Cofre de credenciais](/pt-BR/docs/anyterm/credential-vault)
- [Primeira conexão SSH](/pt-BR/docs/anyterm/first-ssh-connection)

</div>
