---
title: Programa de indicações
description: "Convide alguém: um cadastro confirmado rende pontos, uma conquista e, a partir de certo número, um mês de plano pago. Todos os números são configurações."
keywords: [indicação LifeWell, convidar alguém, recompensa por indicação, mês de plano]
topics: [features, plans]
sidebar_position: 8
---

# Programa de indicações

Você recebe um link. Alguém o abre e cria uma conta. Quando o cadastro dessa pessoa é **confirmado**, você ganha pontos e uma conquista e, ao atingir o número necessário, um mês de um plano pago.

## O que significa confirmado

Confirmado é um sinal real, não um clique: a conta convidada precisa ser nova **e** ter um endereço de e-mail verificado. Quem decide é o servidor, no momento em que as duas coisas são verdadeiras. Um link aberto por alguém que já tem conta não entra na contagem.

Esse rigor é de propósito, porque a confirmação concede um plano pago. Um programa que premiasse um clique pagaria para alguém abrir um link.

## As regras que o banco de dados garante

- **Uma conta só pode ser indicada uma vez.**
- **Você não pode indicar sua própria conta.** O formulário diz isso; quem decide é o banco de dados.
- **Nada no caminho da recompensa pode ser chamado a partir do navegador.** Um *me confirme* que o cliente pudesse chamar seria um *me pague* que o cliente pode chamar.

## O que você pode ver sobre as pessoas que convidou

Só a quantidade. Nunca um nome.

A pessoa convidada nunca é identificada para quem a convidou, e essa promessa é cumprida pela permissão da coluna, e não por uma tela que escolhe não mostrá-la: a consulta que você pode fazer nem sequer devolve o identificador.

## Um mês que se soma, em vez de substituir

Se você já tem um plano pago quando uma recompensa chega, o mês é acrescentado ao fim dele. Ele não substitui o que você pagou.

Os meses de plano por indicações têm um limite, somando todas as pessoas, em cada período de 30 dias. Depois dele, os pontos e a conquista continuam chegando, e o mês de plano espera sua vez até haver espaço.

## Links de plano sem custo \{#free-plan-links}

Uma segunda recompensa conta as pessoas que ficam. Uma indicação *se qualifica* quando a pessoa que você convidou assina um plano, ou quando ela usa o LifeWell em dias suficientes logo depois de entrar, salva algo em cada um deles e tem algumas conexões. A cada certo número de indicações qualificadas, você ganha links para dar. Cada link dá a uma pessoa um plano pago por um tempo, funciona uma vez e fica disponível por um ano. Um plano pago que ela já tenha é estendido, nunca substituído.

## Todos os números são configurações do administrador

Os pontos por cadastro confirmado, a conquista, o número necessário, quantos meses, qual plano, o limite em cada período de 30 dias, e o que uma indicação qualificada exige e rende: tudo isso são configurações da plataforma, não constantes no código. Esses números podem mudar sem uma nova versão, e a frase que você lê é gerada a partir dos valores atuais.

Os números exatos e os limites só são visíveis para quem entrou na conta. São justamente o que alguém montando um esquema de abuso gostaria de saber.

## Onde está o seu link \{#where-it-stands-today}

Ele está em **Conquistas**, na parte **Convidar alguém**. Quem abre esse link e cria uma conta entra na contagem depois de confirmar o e-mail. Quem entrou nunca é mostrado, só a quantidade.

Se a página disser *Os convites estão desativados no momento*, as indicações que você já recebeu não são afetadas, e a conquista que ganhou por elas continua sua.

As pessoas que você convidou e o que isso rendeu estão na [exportação](../reference/export-format.md) como **Pessoas que você convidou** e **Benefícios obtidos com seus convites**.
