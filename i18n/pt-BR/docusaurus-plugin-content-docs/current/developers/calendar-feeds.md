---
title: "Feeds de calendário para Google, Apple e Outlook"
description: "Veja seu calendário do LifeWell no Google Agenda, no Calendário da Apple ou no Outlook por um endereço somente leitura, que você desativa quando quiser."
keywords: [feed de calendário do LifeWell, assinar o calendário do LifeWell, feed ics, assinatura no Google Agenda]
topics: [developers, calendar]
sidebar_position: 6
last_update:
  date: 2026-12-26
  author: Equipe LifeWell
sidebar_label: "Feeds de calendário"
---

# Feeds de calendário

Um feed de calendário coloca seu calendário do LifeWell dentro do aplicativo de calendário que você já usa. Você cria um feed em **Configurações → Outros aplicativos → Feeds de calendário**, copia o endereço e o assina no Google Agenda, no Calendário da Apple, no Outlook ou em qualquer aplicativo que aceite uma assinatura `.ics`. O feed é somente leitura: seu aplicativo de calendário mostra os eventos do LifeWell e não pode alterá-los.

## Como assino um feed?

1. No LifeWell, abra **Configurações → Outros aplicativos → Feeds de calendário** e escolha **Criar um feed**. É preciso ter entrado na conta nos últimos 10 minutos; se faz mais tempo, o LifeWell pede que você entre novamente e traz você de volta.
2. Copie o endereço que ele mostra.
3. No seu aplicativo de calendário, adicione um calendário **a partir de um URL** (no Google Agenda, *Do URL*; no Calendário da Apple, *Nova Assinatura de Calendário*) e cole o endereço.

É o aplicativo de calendário que decide com que frequência consulta o feed, não o LifeWell. Alguns consultam a cada poucos minutos, e o Google Agenda pode levar horas, então uma mudança que você faz no LifeWell pode demorar um pouco para aparecer lá.

## O que o feed contém?

Os compromissos, lembretes, aniversários e planos que você salvou no seu [calendário do LifeWell](../features/calendar-and-appointments.md), com as repetições, mais os aniversários tirados da data de nascimento das pessoas que não estão marcadas como Em memória. O feed vai de 90 dias atrás até cerca de 13 meses à frente, com no máximo 2.000 datas. Horários calculados de medicamentos, estimativas do ciclo e marcos do bebê não entram. Cada item leva o título, o dia, o horário e a duração. O lugar, com quem é e suas notas ficam de fora, e nada mais do seu registro pode ser alcançado por um feed.

Os horários são os do relógio, como no LifeWell: *dentista às 09:30* continua às 09:30 onde quer que você esteja, em vez de se deslocar quando você muda de fuso horário.

## O endereço é um segredo?

Sim. Os aplicativos de calendário não conseguem enviar um token, então a credencial do feed faz parte do endereço dele: qualquer pessoa com o endereço pode ler aquele calendário. É por isso que um feed é feito para entregar o mínimo possível:

- ele alcança **um calendário**, somente leitura, e mais nada do seu registro;
- ele não é uma chave de acesso e não pode ser usado na [API](./api.md);
- você só pode vê-lo de novo pela mesma [regra dos 10 minutos](./authentication.md#can-i-see-a-token-again) que vale para uma chave;
- o LifeWell envia um e-mail a você sempre que um feed é criado.

Se um endereço foi parar onde não deveria, desative o feed e crie outro.

## Como interrompo um feed?

Toque duas vezes em **Desativar este feed**. A partir daí, o endereço responde `404`, e seu aplicativo de calendário retira os eventos na próxima consulta. Crie um feed para cada aplicativo em que você o assina; assim, desativar um deixa os outros funcionando.
