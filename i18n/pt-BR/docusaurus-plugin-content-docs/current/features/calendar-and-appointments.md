---
title: Calendário e compromissos
description: "Um só calendário para compromissos, lembretes, aniversários, dias do ciclo e medicamentos, com o que você queria perguntar na consulta e como foi."
keywords: [calendário LifeWell, registro de compromissos, lista para a consulta, consultas de saúde]
topics: [features, everyday]
sidebar_position: 1
---

# Calendário e compromissos

## O calendário

`/calendar` mostra o mês com compromissos, lembretes, aniversários, dias do ciclo e medicamentos. É um calendário só, e não um médico ao lado de um pessoal, porque a semana não chega em duas metades. No celular, os próximos três dias ficam no lugar do mês.

**Adicionar algo** cria um item, que pode se repetir todos os dias, toda semana, todo mês ou todo ano. Os aniversários vêm da sua lista de pessoas, os marcos de uma criança vêm do registro dela, e as doses vêm dos seus medicamentos: você não digita nada duas vezes. A data prevista da menstruação é uma estimativa baseada nos seus últimos seis ciclos, não um fato.

## Compromissos

`/appointments` traz só os compromissos: os próximos 400 dias, do mais próximo ao mais distante. O calendário mostra o que há em cada dia; esta página mostra o que já está pronto.

Um compromisso aberto mostra:

- quando e onde é, e com quem;
- **O que você queria perguntar** e **O que levar**, duas listas em que você acrescenta e marca itens;
- **Notas**, para tudo o que você quiser ter à mão no dia. Uma lista com marcadores nas notas vira a lista de perguntas a fazer.

Essas listas são a parte que costuma ser escrita no verso de um envelope e se perder entre o estacionamento e o consultório. Aqui elas continuam com o compromisso depois, ao lado de como foi.

## Depois do compromisso \{#afterwards}

A partir do dia do compromisso, **Anotar como foi** abre um campo, **Como foi**. Só você vê isto: nem alguém com quem você compartilha seu calendário, nem o feed de calendário, nem a API, nem um webhook. A [busca](./search.md) encontra o que está ali.

Os compromissos dos últimos 400 dias ficam recolhidos no fim de `/appointments`.

## Alterar ou excluir um item \{#changing-an-entry-or-deleting-it}

**Editar** altera qualquer parte de um item. Quando ele se repete, a mudança vale para todas as datas, e há um só texto de como foi para todas elas.

**Excluir** pergunta antes. O item é excluído em definitivo, com tudo o que você escreveu nele; quando ele se repete, vão junto todas as datas, inclusive as passadas.

O LifeWell não agendou nenhum destes compromissos e não pode alterá-los. Para mudar um horário, ligue para o lugar onde ele está marcado e depois altere a data aqui.

## Lembretes

O formulário oferece um lembrete uma hora antes de um compromisso com horário. No Android, um aviso no dispositivo pode chegar quando as notificações estão disponíveis e permitidas. A web salva o evento sem aviso no dispositivo. Veja [Lembretes](./reminders.md).

## O que está na exportação

Os itens do calendário são exportados como **Calendário**, com as notas e o texto de como foi. As duas listas são exportadas como **Notas de compromissos**. Tudo isso aparece nas exportações em JSON e CSV; as listas não entram no resumo em PDF. Os itens têm data, então um intervalo menor na exportação também vale para eles. Veja [o formato do arquivo exportado](../reference/export-format.md).

## O que isto não é

Não há conexão com o Google Agenda, o Outlook ou qualquer outro calendário externo. Nada é lido deles, e nada é gravado neles. Um compromisso no LifeWell fica no LifeWell.

O que você pode fazer é assinar o LifeWell em um deles: um [feed de calendário somente leitura](../developers/calendar-feeds.md) mostra suas datas lá, e nada volta no sentido contrário.
