---
title: "Doação de sangue: o diretório de doadores"
description: "Um diretório de doadores que mostra o tipo sanguíneo e uma área, nunca um telefone. Cada pessoa responde por si e pode retirar os dados de contato."
keywords: [diretório de doadores de sangue, doação de sangue, pedido de sangue, doadores de sangue LifeWell]
topics: [features, people]
sidebar_position: 6
sidebar_label: "Doação de sangue"
---

# Doação de sangue

:::warning[Isto não é um serviço de emergência]
Se alguém está sangrando ou precisa de uma transfusão agora, ligue para o serviço de emergência local e procure um hospital. Os hospitais têm sangue testado; este diretório tem pessoas que ainda precisam receber o pedido, se deslocar e passar por triagem.
:::

## O diretório

[`/blood-donors`](https://lifewellapp.com/blood-donors) é público. Não é preciso ter conta para consultá-lo. Para fazer um pedido a alguém, é.

Uma listagem mostra o primeiro nome e a inicial do sobrenome, o tipo sanguíneo, a área que a pessoa escolheu, se ela aceita pedidos no momento e o mês da última doação, se ela informou. **Ela não mostra um número de telefone**, e a ideia é exatamente essa: não é um recurso que falta acrescentar.

O LifeWell não conferiu o tipo sanguíneo de ninguém. Tudo em uma listagem foi digitado pela própria pessoa, e o sangue sempre passa por nova tipagem e triagem no hospital que o recebe.

## Oferecer-se para doar

`/profile/blood-donor` cria uma listagem. Você escolhe seu tipo sanguíneo e a área que aceita mostrar: um bairro ou uma cidade, nunca uma rua. Você pode informar o mês da sua última doação; *Prefiro não dizer* fica selecionado até você escolher um. Nada do seu registro de saúde vai junto. O que qualquer pessoa poderá ver está acima do botão, e nada aparece até você concordar.

Você pode mudar de ideia a qualquer momento:

- **Pausar minha listagem** mantém você na lista, com a indicação de pausa, e ninguém pode fazer um pedido a você por três meses. **Voltar a receber pedidos** encerra a pausa antes disso.
- **Remover minha listagem** tira você da lista na hora. Um pedido que chegou antes continua lá, e você ainda pode responder. **Voltar para a lista** coloca você de volta.

## Pedidos

Você faz o pedido a uma pessoa e, ao mesmo tempo, a até nove outras com o mesmo tipo sanguíneo na mesma cidade. Cada uma vê o mesmo pedido, com seu primeiro nome e a inicial do sobrenome, o hospital, a data e o que você escreveu, e responde separadamente. Ninguém recebe seu número, seu endereço, seu sobrenome nem dados do seu registro de saúde.

A pessoa doadora recebe um aviso no LifeWell e um e-mail. Ela sempre pode recusar, e nunca se pergunta o motivo. Quem fez o pedido recebe um aviso com a resposta.

`/dashboard/blood-requests` reúne os dois lados: as pessoas a quem você pediu e as que pediram a você.

## A liberação do contato

Quem aceita doar escolhe o que compartilhar, **com uma pessoa, uma vez**: o nome completo, um número de telefone digitado naquele momento, uma conversa pelo LifeWell, algumas palavras. Duas pessoas que já têm uma conversa continuam nela.

Três coisas decorrem disso, e as três são reais:

- **A liberação pode ser retirada.** Se a pessoa doadora a retirar, os dados também desaparecem da tela de quem pediu, e quem pediu recebe um aviso. O que já foi visto, já foi visto.
- **O pedido também.** Quem pediu pode retirá-lo, mesmo depois de um sim. A pessoa doadora recebe um aviso, e o que ela compartilhou deixa de aparecer ali.
- **O que a pessoa doadora liberou não está na exportação, de propósito.** Uma linha em um arquivo baixado não vale uma só vez nem pode ser retirada, e quem pediu já viu os dados no aplicativo. Torná-los permanentes é uma decisão que a pessoa doadora nunca tomou.

Sua própria listagem e os pedidos que você enviou estão na [exportação](../reference/export-format.md). O número de outra pessoa, não.

## O que isto não é

O LifeWell não organiza doações, não verifica se alguém pode doar nem entra em contato com serviços de sangue. É um diretório e uma forma de pedir. Tudo o que vem depois acontece entre duas pessoas e um hospital.
