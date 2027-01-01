---
title: "Dez idiomas, e unidades à parte"
description: "O LifeWell oferece dez idiomas no aplicativo e nesta documentação, com leitura da direita para a esquerda em árabe e urdu. As unidades são à parte."
keywords: [idioma LifeWell, tradução, i18n, unidades métricas e imperiais, en-GB]
topics: [concepts, i18n, accessibility]
sidebar_position: 6
sidebar_label: "Idioma e unidades"
---

# Idioma e unidades

## Escolha um idioma

O LifeWell oferece inglês, chinês simplificado, hindi, espanhol, árabe, francês, português do Brasil, russo, japonês e urdu. Escolha um idioma no cabeçalho ou em **Configurações → Preferências**. O árabe e o urdu também mudam a direção da página, para que o layout seja lido naturalmente da direita para a esquerda.

Sua escolha acompanha sua conta em todos os dispositivos. Ela não muda as unidades que você escolheu para suas medições. A documentação e as páginas públicas têm um endereço em cada idioma, então você pode enviar a alguém o link direto da versão que essa pessoa lê.

Dois detalhes, se um dia você ler os arquivos de tradução:

- **As chaves descrevem o significado, não o texto em inglês.** Reescrever uma frase não quebra nada.
- **Nada é montado com pedaços traduzidos.** Uma chave é uma frase inteira, com os valores inseridos nela, porque a ordem das palavras não é a mesma em todos os idiomas.

## As unidades são uma preferência, não um idioma

**Métrico** ou **Imperial** é uma escolha sua, em **Configurações → Preferências**, separada do idioma de propósito. Uma pessoa que lê inglês pensa em libras, outra em quilogramas; nem uma coisa nem outra decorre do idioma da interface.

Por baixo, **o registro guarda uma unidade canônica e converte na leitura**. Duas consequências:

- Mudar a preferência mostra seu histórico de outra forma, sem reescrevê-lo.
- Cada entrada leva a própria unidade, então trocar a preferência não pode reinterpretar em silêncio doze anos de medições.

## Datas, números e o primeiro dia da semana

As datas e os números seguem o idioma que você escolheu, com os recursos de internacionalização do dispositivo. Por isso, uma data pode aparecer como *8 September 2026* em inglês e em outra ordem em outro idioma. **Primeiro dia da semana** é uma configuração à parte, guardada neste dispositivo: segunda-feira, domingo ou sábado. Mudar o idioma não a altera em silêncio.

O dia a que uma entrada pertence vem do **seu dispositivo**, não de um servidor. Veja [O modelo de dados](./data-model.md#the-date-comes-from-your-device).

## Acessibilidade

A interface é construída com o React Aria Components, que cuida do teclado e da integração com leitores de tela em todos os controles interativos, em vez de deixar que cada tela se lembre disso.

O mínimo com que toda tela é construída: contraste AA, foco visível, uso completo pelo teclado, áreas de toque de pelo menos 44 pixels, um layout que funciona de 320 a 2560 pixels de largura e uma [opção de animações reduzidas](./appearance.md#motion) que tira as animações sem tirar informação.

Os gráficos trazem uma tabela legível com os mesmos números, então um gráfico nunca é a única forma de chegar a um valor.
