---
title: "Aparência: tema, cores, texto e animações"
description: Um ícone e um painel para tema, cores, cantos, espaçamento, tamanho do texto, fonte, painéis e animações. Tudo é aplicado antes de a página aparecer.
keywords: [tema LifeWell, modo escuro, configurações de aparência, tamanho do texto, animações reduzidas]
topics: [concepts, appearance]
sidebar_position: 5
sidebar_label: "Aparência"
---

# Aparência

Um ícone na barra superior. Um painel. Todas as configurações de aparência nele, em qualquer tela, com ou sem acesso à conta.

## As oito configurações

| Configuração | Opções | O que muda |
|---|---|---|
| **Tema** | Escuro, Claro, Sistema | Escuro ou claro, ou o que estiver definido no seu dispositivo |
| **Cores** | Crepúsculo, Oceano, Musgo | A cor de destaque e os tons neutros ao redor dela |
| **Cantos** | Retos, Discretos, Suaves, Arredondados | O arredondamento de tudo |
| **Espaçamento** | Compacto, Confortável, Amplo | O espaço que cada linha ocupa |
| **Tamanho do texto** | Pequeno, Médio, Grande | Todos os tamanhos de letra, não só o do texto corrido |
| **Fonte** | Editorial, Simples | A fonte do aplicativo. As duas já estão no seu dispositivo |
| **Painéis** | Sólidos, Translúcidos | Como os painéis aparecem sobre a página |
| **Animações** | Sistema, Completas, Reduzidas | O quanto as coisas se movem |

As alterações são aplicadas imediatamente, e **Restaurar padrões** fica no fim do painel.

## Tudo é aplicado antes de a página aparecer

As configurações são lidas e aplicadas à página **antes de qualquer coisa ser desenhada**. O tema errado não pisca na tela enquanto o aplicativo inicia, porque o tema é decidido antes de o aplicativo rodar.

É por isso que elas ficam guardadas em um só lugar e são aplicadas a partir de uma única tabela, em vez de espalhadas pelos componentes. Uma cor ou um arredondamento fixo dentro de um componente é invisível para este painel, e é essa falha que o controle único existe para evitar.

## Animações \{#motion}

**O movimento nunca carrega significado.** A opção *Reduzidas* tira as animações sem tirar informação.

*Sistema* segue o seu dispositivo. A página recebe a resposta, e não a palavra *Sistema*, e esse detalhe importa: uma consulta direta a `prefers-reduced-motion` prevaleceria sobre qualquer configuração, e quem pede movimento reduzido no sistema operacional não poderia escolher animações completas no aplicativo. Resolver isso uma única vez faz com que *Completas* queira dizer completas.

## Onde as escolhas ficam

Suas escolhas são guardadas neste dispositivo. Enquanto **Usar minha aparência em todos os dispositivos** está ativado, em **Configurações → Preferências**, elas também acompanham sua conta: você muda uma opção em um dispositivo, e os outros ficam iguais na próxima vez que abrirem. Isso começa ativado. Desative se quiser aparências diferentes no notebook e no celular; cada dispositivo mantém então a sua.

## Contraste e áreas de toque

Contraste AA e uma área de toque de pelo menos 44 pixels são o mínimo com que toda tela é construída, junto com foco visível, uso completo pelo teclado e um layout que funciona de 320 a 2560 pixels de largura.
