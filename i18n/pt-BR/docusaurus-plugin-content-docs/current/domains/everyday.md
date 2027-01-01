---
title: "Dia a dia: calendário, notas e listas"
description: "Calendário, compromissos, notas, lugares salvos, lembretes e a lista de compras: a semana comum que segura todo o resto."
keywords: [calendário LifeWell, compromissos, aplicativo de notas, lembretes, lista de compras]
topics: [domains, everyday]
sidebar_position: 4
sidebar_label: "Dia a dia"
---

# Dia a dia

A semana comum. Não é a área interessante, mas é a que segura todo o resto.

## Calendário e compromissos

`/calendar` é o mês, e `/appointments` é a lista. Um compromisso traz duas listas, a do que você quer perguntar e a do que precisa levar: a parte que costuma ser anotada no verso de um envelope e se perder.

Veja [Calendário e compromissos](../features/calendar-and-appointments.md).

Para ver essas datas no aplicativo de calendário que você já usa, crie um [feed de calendário somente leitura](../developers/calendar-feeds.md).

## Notas

`/notes` guarda notas escritas, em pastas de um só nível. Vale saber duas coisas sobre elas:

- **O aviso abaixo de uma nota só diz *Salvo* quando ela já está no servidor.** Se a gravação falhar, ele também diz isso, e você pode copiar o texto.
- **Excluir uma pasta nunca exclui as notas dela.** Elas saem da pasta e continuam no seu registro. Quem garante essa promessa é o banco de dados, não a tela que faz a pergunta.

**Ver estas notas no mapa** abre `/maps/notes`, onde cada nota aparece ao lado da pasta em que está.

## Lugares salvos

Um lugar é o nome que você associa a uma memória ou a um item do calendário. Os lugares aparecem em `/maps` e na exportação.

[Como funcionam os mapas e os lugares salvos](../features/maps.md) explica cada página.

## Lembretes

Em **Configurações → Lembretes**, você escolhe quais tipos de lembrete podem chegar até você. Os de medicamentos e de compromissos começam ativados ali, e cada medicamento ainda tem um botão próprio, que começa desativado. Os de pausa para os olhos, movimento e postura começam desativados até você escolher os horários. Nenhum aviso automático para registrar o dia é criado. Veja [Lembretes](../features/reminders.md).

## Lista de compras

Ela é montada a partir das refeições que você planejou para a semana, mais o que você acrescenta à mão, e pode ser compartilhada como texto simples, para que quem faz as compras não precise de conta. Veja [Lista de compras](../features/shopping-list.md).

## Onde as notas se encaixam

O menu do aplicativo coloca **Notas** em **Memórias**. Este guia também fala delas aqui porque podem guardar os detalhes comuns de um compromisso ou de um lugar. Em ambos os contextos, continuam sendo notas escritas; abri-las pelo menu não as transforma em fotos nem em itens do álbum de recortes.
