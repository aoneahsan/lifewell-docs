---
title: "A API do LifeWell: REST e OpenAPI"
description: "A API REST do LifeWell: um endereço base, paginação por cursor com 20 linhas por padrão e 50 no máximo, e o arquivo OpenAPI que descreve cada rota."
keywords: [API do LifeWell, API REST do LifeWell, openapi, paginação da API, next_cursor]
topics: [developers, api, reference]
sidebar_position: 3
last_update:
  date: 2026-12-26
  author: Equipe LifeWell
sidebar_label: "A API do LifeWell"
---

# A API do LifeWell

A API do LifeWell é uma API REST em um único endereço base. Cada rota e cada campo dela estão descritos em um arquivo OpenAPI que programas conseguem ler, e é esse arquivo, e não esta página, que serve de referência. Esta página diz onde ele está, como lê-lo e quais regras toda rota segue.

## Qual é o endereço base?

```text
https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1
```

O `v1` no fim é a versão da API. Toda solicitação precisa de uma chave de acesso ou de uma conexão de aplicativo; veja [Chaves de acesso e autenticação](./authentication.md). Chame a API a partir de um script ou de um servidor: uma solicitação feita por uma página de outro site é recusada.

```bash
curl -H "Authorization: Bearer $LIFEWELL_KEY" \
  https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/token
```

`/v1/token` é uma boa primeira solicitação: ela diz quais escopos a chave tem, e qualquer chave pode fazê-la. Com o escopo `account:read`, `/v1/account` responde com seu nome, seu plano e seu idioma.

## Onde está a referência completa? \{#where-is-the-full-reference}

| Arquivo | Endereço | Leia com |
|---|---|---|
| OpenAPI 3.1, JSON | [`/v1/openapi.json`](https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/openapi.json) | Qualquer ferramenta OpenAPI: Swagger UI, Redocly, Postman, Insomnia ou um gerador de clientes |
| O mesmo, em Markdown, com os eventos de webhook de cada parte | [`/v1/openapi.md`](https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/openapi.md) | Um navegador, um editor de texto ou um assistente de IA em que você o cole |

Nenhum dos dois precisa de chave. Os dois são gerados da mesma fonte que a própria API, então não podem descrever uma rota que não existe nem deixar de fora uma que existe. Não há uma página por recurso neste site; os detalhes estão no arquivo.

## Como ler o arquivo OpenAPI?

Três partes dele respondem à maioria das perguntas:

- **`paths`**: todas as rotas, o método de cada uma, o escopo de que ela precisa e os filtros e ordens que uma lista aceita.
- **`components.schemas`**: todos os campos que uma resposta pode trazer, com o tipo de cada um. Um campo que não está listado ali nunca é enviado.
- **`components.securitySchemes`**: as duas formas de entrar, uma chave de acesso e o OAuth.

As partes do seu registro que a API alcança, e quais campos de cada uma, são exatamente as que o arquivo lista. O que não está nele não pode ser alcançado, de propósito.

## Como funciona a paginação?

Toda lista é dividida em páginas:

- **20 linhas por página** por padrão e **50 no máximo**. `limit` define o número.
- Uma página que tem outras depois dela traz um `next_cursor`, dentro de `meta`. Envie esse valor de volta como `cursor` para receber a próxima página.
- Na última página, `next_cursor` é `null`.

Um cursor é um marcador de leitura, não um número de página, então uma linha adicionada enquanto você lê não desloca todo o resto em uma posição.

## Como repetir uma solicitação sem adicionar algo duas vezes? \{#how-do-i-retry-without-adding-something-twice}

Envie um cabeçalho `Idempotency-Key`, com qualquer texto único de até 128 caracteres, junto com uma solicitação que adiciona algo. Se a resposta não chegou até você, envie a mesma solicitação com o mesmo valor de novo, em até 24 horas: você recebe de volta o primeiro registro, e nada é adicionado duas vezes. O mesmo valor com um corpo diferente é recusado com `409`.

## E os limites de uso e os erros?

São os mesmos em todas as rotas. Os dois estão na página [Chaves de acesso e autenticação](./authentication.md#what-are-the-rate-limits).
