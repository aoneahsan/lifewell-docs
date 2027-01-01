---
title: "O modelo de dados por trás de um registro LifeWell"
description: "Como o LifeWell guarda uma vida no Postgres: uma tabela por ideia, uma só fonte para todos os acompanhamentos e as três decisões que moldam o resto."
keywords: [modelo de dados LifeWell, esquema Postgres, medições, dados dos acompanhamentos, projeto de banco de dados]
topics: [concepts, architecture]
sidebar_position: 2
sidebar_label: "O modelo de dados"
---

# O modelo de dados

Postgres. Uma tabela por ideia, não uma por tela.

## Uma só fonte para todos os acompanhamentos

`/tracking`, `/health/water` e a ação rápida do painel são **três formas de ver uma única fonte**, não três fontes.

| Objeto | O que é |
|---|---|
| `metric_definitions` | O cadastro do que é um acompanhamento: unidade, como um dia é resumido, limites razoáveis, qual gráfico, qual área, uma meta padrão. Uma linha sem proprietário é um acompanhamento do sistema; uma linha pode pertencer a uma pessoa, mas nenhuma tela cria uma |
| `metric_entries` | Todas as medições, de todas as áreas. A série ao longo do tempo |
| `user_metric_settings` | Sua meta, a visibilidade e a ordem de cada acompanhamento. Sem uma linha aqui, valem os padrões |
| `metric_daily` | Uma visão (view): uma linha por pessoa, acompanhamento e dia, resumida pela regra do próprio acompanhamento |

O aplicativo 2.x gravava o mesmo número em vários lugares e deixava as cópias se afastarem. Corrigir isso foi a mudança mais valiosa da reconstrução.

## Três decisões que vale conhecer antes de ler o resto

### A forma de resumir um dia não é um detalhe visual

Um acompanhamento **soma** (água, passos, calorias, caminhada) ou fica com o valor **mais recente** (peso, pressão arterial, sono, humor).

Esse único campo decide como o dia é totalizado *e* se uma segunda entrada no mesmo dia é uma medição nova ou uma correção. Quem garante a regra é um índice no banco de dados, e não um serviço que alguém poderia contornar.

### A data vem do seu dispositivo \{#the-date-comes-from-your-device}

O *hoje* de um acompanhamento diário é o hoje da **pessoa**. Quem está em UTC+5 e registra água às duas da manhã está no dia de hoje; uma data tirada do relógio de um servidor colocaria a entrada em ontem, e o dia dessa pessoa pareceria recomeçar às cinco da manhã.

Só o dispositivo conhece a diferença de fuso, então é o cliente que diz qual é o dia. Não há valor padrão.

### A unidade é guardada em cada entrada

Mudar do sistema métrico para o imperial não pode reinterpretar em silêncio doze anos de registros. Cada número é guardado em uma unidade canônica, com essa unidade ao lado, e a conversão acontece na leitura.

## Todo o resto

Ao redor desse núcleo ficam as tabelas de cada área: condições e episódios, medicamentos e doses, refeições e refeições guardadas, dias do ciclo, crianças e seus registros, pessoas e as ligações entre elas, fotos e memórias, notas e pastas, itens do calendário e suas listas, conversas e mensagens, publicações na comunidade, listagens de profissionais, listagens de doadores de sangue e as linhas da própria conta.

A lista completa, com o que cada uma guarda e como é exportada, está em [O formato do arquivo exportado](../reference/export-format.md). Essa página é conferida com o mesmo catálogo que a exportação lê.

## Linhas permanentes e linhas com data

Toda tabela é de um tipo ou do outro, e essa distinção atravessa o produto inteiro:

- Uma linha **com data** pertence a um dia: uma medição, uma dose, uma refeição, um compromisso.
- Uma linha **permanente** é o que as linhas com data *querem dizer*: um medicamento, uma condição, uma refeição guardada, uma meta.

Os filtros de data valem para o primeiro tipo e nunca para o segundo, porque uma lista de doses sem nenhum medicamento ligado a elas não é uma exportação menor, é uma exportação quebrada.

## O que não é modelado, de propósito

- **Sem pontuações de saúde, sequências, rankings nem níveis.** Os registros do dia a dia e da saúde são observações, não uma medida do seu valor. O [programa de indicações](../features/referrals.md), separado, pode dar pontos e conquistas por convites confirmados; essas recompensas não avaliam sua saúde nem sua atividade diária.
- **Sem coluna de e-mail.** O provedor de identidade é quem guarda seu endereço de e-mail; uma segunda cópia teria duas origens de gravação e ficaria desatualizada na primeira mudança.
- **Sem permissão para compartilhar a localização.** O enum que define o que um compartilhamento pode levar tem três membros (acompanhamentos, medicamentos e árvores), e nenhum deles é a localização.
