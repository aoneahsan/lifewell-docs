---
title: "Mapas e lugares: a página Conexões"
description: "A página Conexões liga memórias, notas, pessoas, eventos e os lugares que você salvou, lidos nos registros originais. O histórico de localização é à parte."
keywords: [mapas LifeWell, mapa de memórias, lugares salvos, histórico de localização, registro de lugares]
topics: [features, people, memories]
sidebar_position: 10
sidebar_label: "Mapas e lugares"
---

# Mapas e lugares

O menu chama `/maps` de **Lugares**, e a página em si tem o título **Conexões**. Ela mostra como os itens que você já registrou se relacionam, com uma camada Lugares para os nomes que você associou a memórias ou eventos. Ela lê os registros originais, em vez de fazer uma segunda cópia ou deduzir coordenadas geográficas. Uma linha tracejada é uma ligação que você ainda não confirmou.

## As páginas de Conexões \{#the-connection-views}

| Endereço | O que abre |
|---|---|
| `/maps` | A página Conexões, com camadas para tudo, pessoas, lugares e histórico de localização |
| `/maps/memories` | A mesma página, começando pelas suas memórias |
| `/maps/notes` | A mesma página, começando pelas suas notas |
| `/maps/events` | A mesma página, começando pelos seus compromissos |
| `/maps/chats` | A mesma página, começando pelas suas conversas |
| `/maps/people` | Um gráfico das pessoas e das relações entre elas |

`/maps/full` dá mais espaço ao gráfico de pessoas, tirando o que há em volta dele na página. Um registro grande mostra primeiro a parte mais próxima, e abrir qualquer linha leva adiante.

## Lugares salvos

Um lugar aqui é o nome que você digitou, não uma posição que o LifeWell coletou. A camada Lugares mostra as memórias e os itens do calendário com nome de lugar. Cada nome fica com a memória ou o item do calendário e vai com ele para [a exportação](../reference/export-format.md).

## Histórico de localização \{#location-history}

Registrar onde você está é um recurso à parte, **desativado por padrão**, e continua assim até você ativá-lo em `/people/location-tracking`. Ele registra no aplicativo LifeWell para Android, a partir da versão 3.32.0. O Android pede primeiro a localização aproximada. Para continuar registrando depois de fechar o LifeWell, você escolhe o acesso em segundo plano nas Configurações do Android. Você pode recusar qualquer uma das permissões e continuar usando o restante do LifeWell.

Os pontos são guardados com precisão aproximada de 100 metros e por 90 dias. Eles ficam nesse dispositivo, a menos que você também ative *Manter uma cópia na minha conta, além deste dispositivo*; essa cópia fica com a Supabase, o provedor de hospedagem do LifeWell. `/people/location-history` lista os pontos, `/people/journeys` os mostra como os dias em que você se deslocou, e **Excluir todo o histórico de localização** remove tudo de uma vez, sem desativar o registro.

:::note[A localização nunca é compartilhada com outra conta]
Um link pode levar um acompanhamento, seus medicamentos ou uma árvore, e nada mais, e um nível para uma pessoa conectada alcança [29 partes do seu registro](../domains/sharing.md#a-level-for-a-connected-person), das quais a localização não faz parte. Não existe permissão de localização, e isso é um fato do banco de dados, não uma tela que escolheu não oferecê-la.
:::

## O que vai na exportação

As posições guardadas na sua conta estão em JSON e CSV, em *Locais salvos*, com suas configurações de localização ao lado. O PDF conta as posições, em vez de imprimir uma lista de coordenadas. Os pontos guardados só no seu celular não entram na exportação.
