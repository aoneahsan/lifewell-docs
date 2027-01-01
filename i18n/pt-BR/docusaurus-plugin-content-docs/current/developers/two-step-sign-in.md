---
title: "Acesso em duas etapas com um aplicativo autenticador"
description: "Ative o acesso em duas etapas na sua conta LifeWell com um aplicativo autenticador, guarde os códigos e escolha se um navegador é lembrado por 30 dias."
keywords: [acesso em duas etapas do LifeWell, autenticação de dois fatores, aplicativo autenticador, códigos de recuperação]
topics: [developers, security]
sidebar_position: 7
last_update:
  date: 2026-12-31
  author: Equipe LifeWell
sidebar_label: "Acesso em duas etapas"
---

# Acesso em duas etapas

O acesso em duas etapas pede um código de seis dígitos de um aplicativo autenticador cada vez que você entra no LifeWell, depois de entrar com o Google. Quem consegue entrar na sua Conta do Google ainda não consegue abrir seu registro no LifeWell sem o seu celular. Ele é opcional para você e obrigatório para todas as pessoas que cuidam do painel administrativo.

## Como ativo?

1. Abra **Configurações → Segurança → Acesso em duas etapas** e escolha **Ativar acesso em duas etapas**.
2. Leia o QR code com um aplicativo autenticador: Google Authenticator, Microsoft Authenticator, 1Password, Bitwarden ou qualquer outro que gere códigos de seis dígitos. Se não puder lê-lo, digite a chave mostrada embaixo dele.
3. Digite o código que o aplicativo mostra. O acesso em duas etapas fica ativado assim que o LifeWell o aceita.

## O que são códigos de recuperação?

Quando você ativa o recurso, o LifeWell mostra **10 códigos de recuperação**, uma única vez. Cada um tem dez letras e números, como `K7M2P-9QXDT`, e permite que você entre uma vez se o celular for perdido ou formatado. Salve-os como arquivo de texto ou copie-os para um lugar que não seja o seu celular.

- Cada código funciona uma vez.
- Nos dez minutos depois de usar um deles, você pode configurar seu novo celular, que vem com dez novos códigos de recuperação. Se você ainda tem o celular antigo, pode pular isso.
- **Gerar novos códigos** substitui o conjunto inteiro, e os códigos antigos deixam de funcionar. Antes disso, é pedido um código atual.

Se você perdeu o celular e os códigos, escreva para nós pela [página de contato](https://lifewellapp.com/contact) usando o e-mail com que entra na conta. Confirmamos que a conta é sua antes de desativar o acesso em duas etapas para você.

## O que faz “Lembrar deste navegador por 30 dias”?

Na tela em que você digita o código, aparece também **Lembrar deste navegador por 30 dias**. A opção vem desmarcada e continua assim, a menos que você a marque.

- **Desmarcada**: na próxima vez que você entrar, o LifeWell pede um código de novo.
- **Marcada**: este navegador, neste dispositivo, dispensa o código por 30 dias a partir de agora. Outro navegador, ou outro dispositivo, continua pedindo.

O aplicativo Android não tem essa opção. Ele pede o código uma vez, quando você entra, e não pede de novo até você sair da conta.

Sair da conta acaba com isso naquele navegador. **Configurações → Segurança → Navegadores que dispensam o código** lista cada navegador lembrado, com a data em que foi lembrado e a data em que isso termina; **Esquecer este navegador** encerra um, e **Esquecer todos os navegadores** encerra todos. Desativar o acesso em duas etapas esquece todos eles.

Um navegador lembrado ainda pede um código para criar ou mostrar uma chave de acesso ou o segredo de um webhook, para deixar um aplicativo alterar algo, para confirmar uma exclusão que um aplicativo preparou e para mudar o próprio acesso em duas etapas.

## Onde mais ele pede um código?

- **Ao criar uma chave de acesso, um feed ou um endereço de webhook, ou ao mostrar um deles de novo**, a menos que você tenha digitado um código nos últimos 10 minutos. Veja [Chaves de acesso](./authentication.md#can-i-see-a-token-again).
- **Ao conectar um aplicativo ou um assistente de IA**; veja [Assistentes de IA](./mcp.md#what-does-the-consent-page-ask).
- **Ao confirmar uma exclusão** que um aplicativo ou um assistente preparou.
- **Ao gerar novos códigos de recuperação e ao desativar o acesso em duas etapas.**

## Quem administra precisa usar?

Sim. As [páginas administrativas](../admin.md) incluem controles de contas e de planos, então a equipe entra com um código de um aplicativo autenticador, além do Google. Um navegador que você pediu ao LifeWell para lembrar dispensa o código por 30 dias, aqui também.
