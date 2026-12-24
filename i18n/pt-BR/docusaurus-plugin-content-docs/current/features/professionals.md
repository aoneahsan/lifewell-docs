---
title: "O diretório de profissionais"
description: "Um diretório de profissionais que se cadastraram por conta própria. A consulta ao cadastro confirma somente o número e o nome mostrados. Não há avaliações nem recomendações."
keywords: [profissionais LifeWell, diretório de profissionais, registro profissional, consulta]
topics: [features, people]
sidebar_position: 5
sidebar_label: "Profissionais"
---

# Profissionais

`/professionals` é um diretório de profissionais que se cadastraram. Se você é um deles, pode criar seu perfil em `/profile`.

## A consulta ao cadastro confirma somente o número e o nome mostrados \{#a-register-check-confirms-only-the-number-and-name-shown}

Essa frase aparece no próprio diretório, logo no início. É a informação mais importante desta página.

Cada pessoa digitou os dados da própria listagem. Um número de registro aparece como conferido somente depois que o encontramos sob o nome dela no cadastro público que ela indicou. A listagem identifica esse cadastro para você consultar diretamente. É o alcance real da nossa conferência. Não há avaliações nem recomendações.

## O que a pessoa declarou e o que alguém conferiu

Cada perfil tem três colunas: o que a pessoa declarou, o que o LifeWell verificou e como você pode conferir. **A coluna do meio geralmente fica vazia — e isso é intencional.**

Um selo de *verificado* poderia parecer uma confirmação de cinco coisas diferentes: qualificação, registro, seguro, identidade e disponibilidade. O selo não provaria nenhuma delas. As três colunas mostram exatamente em qual declaração você está confiando e a quem pedir confirmação. Não há selo de verificação no diretório, e o profissional não pode preencher a coluna reservada ao administrador.

O LifeWell também confirma que o endereço de e-mail recebe mensagens, pois a pessoa abriu um link enviado a ele. Só o servidor registra essa confirmação, que não prova nada sobre a qualificação profissional.

:::note[Uma declaração sem entidade de registro não pode ser aprovada]
Um administrador pode registrar uma conferência junto a uma entidade profissional identificada. Se a declaração não informar nenhuma entidade, ela só pode ser recusada. Essa regra está no banco de dados: a função gera um erro em vez de gravar uma conferência sem fundamento. Uma aprovação sem registro não significaria nada.
:::

Todas as aprovações e recusas ficam no histórico de auditoria. Cada recusa inclui o motivo.

## Oferecer horários

Um profissional pode publicar horários disponíveis. Quando alguém reserva um deles, abre uma **consulta**: uma [conversa](./community-and-chats.md#conversas) de outro tipo.

Não é possível excluir um horário reservado enquanto uma consulta estiver ligada a ele. Ao retirar um perfil, as conversas são encerradas antes, para que nenhuma fique sem referência.

## Consultas e seu plano

- **Free:** Pedidos de consulta a profissionais, com até 10 aguardando resposta ao mesmo tempo; o Pro remove o limite
- **Pro** e **Family:** Pedidos de consulta a profissionais sem limite de pedidos aguardando resposta

Um pedido acima do limite é recusado pelo servidor, e não apenas por um botão escondido. Veja [Planos](../plans.md).

## O que entra na exportação

Seu perfil profissional, as informações que você declarou, os horários que ofereceu e as conferências dos seus registros. O perfil de outra pessoa pertence ao registro dela.
