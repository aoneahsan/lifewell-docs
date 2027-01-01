---
title: Contribuir com esta documentação
description: "Como corrigir uma página, o que cabe aqui e a única regra que importa: esta documentação só pode descrever o que o produto faz de verdade."
keywords: [contribuir com a documentação LifeWell, editar a documentação, repositório da documentação]
topics: [about]
sidebar_position: 3
---

# Contribuir com esta documentação

Esta documentação é um [repositório público](https://github.com/aoneahsan/lifewell-docs). O aplicativo não é.

## Corrigir uma página

Todos os guias e todas as publicações têm um link **Editar esta página** no fim. Ele abre o arquivo no GitHub, onde você pode propor uma mudança sem clonar nada. Em uma página traduzida, ele abre o arquivo em inglês; as traduções estão na pasta `i18n`, com uma pasta para cada idioma.

Pequenas correções, como um endereço errado, um número de versão antigo ou uma frase que deixou de ser verdade, são as contribuições mais úteis e não precisam de conversa antes.

## A única regra

**Uma página só pode descrever o que o produto faz de verdade.** Portanto:

- Se algo não foi feito, a página diz **não existe**, e não *em breve*.
- Se algo está pronto, mas não está ativado, a página diz qual é o caso.
- Se um número pode ser conferido, ele vem do código, e não da memória.
- Uma limitação é dita ao lado da afirmação que ela limita, no mesmo parágrafo. Uma ressalva três seções adiante é uma ressalva que ninguém lê.

## Voz

Segunda pessoa. **Sem contrações** em inglês: escreva *it is* e *does not* por extenso. Sem pontos de exclamação. Inglês britânico. Nos títulos, maiúscula só no começo.

Uma frase afirmativa curta e, depois, uma mais longa que a qualifica ou dá permissão a quem lê. A maioria destas páginas tem essa forma, e acompanhá-la é mais útil do que seguir um manual de estilo.

Nunca *empower*, *journey*, *seamless*, *unlock* ou *effortless*, nem qualquer texto que trate uma lacuna no registro de alguém como um fracasso.

## Rodar no seu computador

```bash
yarn install
yarn build
yarn serve
```

`yarn build` gera os dez idiomas. `yarn build:en` gera só as páginas em inglês, o que basta para conferir uma correção em uma delas.

A compilação também confere os links: um link interno quebrado faz com que ela falhe, em vez de ir para o ar.

## O que não cabe aqui

- Qualquer coisa que possa identificar uma pessoa, inclusive uma conta real, um endereço de e-mail real ou uma captura de tela com o registro de alguém.
- Credenciais de qualquer tipo. Este repositório é público.
- Planejamento interno, planos de futuro ou filas de tarefas.
