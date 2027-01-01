---
title: "Saúde: acompanhamentos, medicamentos e refeições"
description: "Acompanhamentos, medicamentos, alimentação, exercícios e condições: uma área ao redor das pessoas da sua vida, se você quiser, e não o centro do LifeWell."
keywords: [saúde LifeWell, acompanhar a saúde, registro de medicamentos, registro de sintomas, sinais vitais]
topics: [domains, health]
sidebar_position: 6
sidebar_label: "Saúde"
---

# Saúde

Uma área ao redor das pessoas da sua vida, que está ali se você quiser usá-la. O LifeWell reúne as pessoas e os momentos da sua vida em um só lugar; a saúde é uma das coisas ao redor deles que ajudam sua vida a ir bem, não o centro do aplicativo.

## Acompanhamentos

`/health/water` e todas as telas ao lado dela mostram **um único** conjunto de dados. Um copo registrado na ação rápida do painel, em `/health/water` ou em `/tracking` é a mesma linha: não há uma segunda cópia que possa ficar diferente.

Cada acompanhamento tem uma unidade, uma forma de resumir o dia e limites razoáveis. As formas são duas, diferentes de propósito:

- **Somar** — água, passos, calorias, caminhada. Uma segunda entrada no dia é outra medição.
- **Valer a mais recente** — peso, pressão arterial, sono, humor. Uma segunda entrada no dia é uma correção.

Quem garante essa diferença é o banco de dados, e não uma tela; por isso, ela vale para uma linha que chega por qualquer caminho.

As telas com data são água, passos, calorias, peso e IMC, pressão arterial, glicemia, colesterol, frequência cardíaca, sono e caminhada. O LifeWell não lê pedômetros nem outros aplicativos de saúde: aqui aparece apenas o que você informou.

**Seu dia é o seu dia.** A data de uma entrada vem do seu dispositivo, não do relógio de um servidor. Quem está em UTC+5 e registra água às duas da manhã está no dia de hoje, e o dia dessa pessoa não recomeça às cinco da manhã.

## Medicamentos

`/health/medications` guarda o que você toma: o medicamento, a dose, os horários e o registro das doses de fato tomadas. `/health/child-medication` é a mesma lista, filtrada para as crianças do seu registro. Os medicamentos delas ficam no registro de cada uma, não no seu.

O LifeWell não recomenda doses nem verifica interações, e nada do que você digita ali é conferido em um banco de dados médico. Um medicamento pode gerar um [lembrete](../features/reminders.md) quando você marca *Quero lembretes deste medicamento*; no começo, essa opção fica desativada.

## Alimentação e refeições

O ponto de partida é `/diet-plan`. Dentro dele:

- **Refeições** — o que você comeu e quando.
- **Refeições que você guarda** — o que você come com frequência, para repetir com um toque. Não é um livro de receitas.
- **Planejador de refeições**, e a **[lista de compras](../features/shopping-list.md)** que ele pode preencher.
- **Janela de alimentação**, para quem segue uma.
- **Porções** e **Resumo das refeições**, onde todo valor de energia é uma estimativa. Não há meta.

## Exercícios

`/exercise` registra sessões: o que você fez, por quanto tempo e com que esforço. `/health/stretching`, `/health/yoga` e `/health/kegel` vêm com um cronômetro que conta os movimentos para você. `/health/workout-timer`, com o título **Treinos**, é o registro de depois.

## Condições de saúde

O ponto de partida é `/health/symptoms`. Uma condição é um registro permanente, com o que é e desde quando, e um episódio é um registro com data, abaixo dela. Ao redor ficam alergias, asma, artrite, enxaqueca, vacinas, resultados de exames e um histórico médico.

A separação serve para quando você for reler: uma lista de episódios sem nenhuma condição ligada a eles não diz quase nada.

## O que esta área não é

Ela não dá notas a você, não classifica você nem conta sequências. As únicas avaliações são as suas, como a intensidade que um episódio teve para você. Uma lacuna no registro é uma lacuna no registro: *um registro com lacunas ainda é um registro*.

## Levar uma cópia

Você pode incluir os registros de saúde de um intervalo de datas em [uma exportação](../your-data/export.md). JSON e CSV incluem os campos compatíveis das tabelas, com limite de 5.000 linhas por tabela. O PDF é um resumo mais curto para uma consulta; ele deixa de fora alguns campos privados e as linhas que existem em grande volume.
