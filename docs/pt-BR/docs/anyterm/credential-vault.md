---
title: "AnyTerm | Cofre de credenciais"
description: "Defina como acessar senhas, chaves privadas e segredos de códigos de uso único. O cofre criptografado fica neste dispositivo."
outline: [2, 3]
---

# Cofre de credenciais

Defina como acessar senhas, chaves privadas e segredos de códigos de uso único. O cofre criptografado fica neste dispositivo.

## Configure o acesso local

1. Escolha **Standard** para tentar usar o chaveiro do sistema ao iniciar. Em **Hardened**, informe a senha mestra a cada início. O cofre também é bloqueado ao bloquear a tela ou após cinco minutos sem usar credenciais.
2. Crie uma senha mestra com pelo menos 12 caracteres ou gere uma. Salve-a em um gerenciador de senhas antes de confirmar. Os dois modos exigem a senha na criação.
3. Baixe a **Recovery Key** e guarde-a separadamente. Quem tiver a chave e os dados criptografados correspondentes poderá acessar as credenciais.

<DocsFigure src="/anyterm/vault-en.webp" :crop="[568, 173, 848, 854]" alt="Opções de desbloqueio do cofre" caption="O modo de inicialização determina quando o app solicita a senha mestra." :width="1984" :height="1200" eager />

## Recupere o acesso

Em **Settings → Credential vault**, veja o estado do cofre ou repita o desbloqueio pelo sistema. Se ele falhar, use a senha mestra. A chave de recuperação exige os dados e metadados originais.

A exportação de hosts exclui senhas, chaves privadas e segredos OTP. Antes de trocar de máquina, confira se tem as credenciais originais. Entrar na conta não recupera um cofre perdido.

## Guias relacionados

<div class="docs-section-links">

- [Instalação](/pt-BR/docs/anyterm/installation)
- [Hosts e servidores de salto](/pt-BR/docs/anyterm/hosts-and-routes)

</div>
