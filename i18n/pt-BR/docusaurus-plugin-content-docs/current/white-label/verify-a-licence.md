---
title: "Verificar uma licença white-label do LifeWell"
description: "Confira se uma versão do LifeWell é licenciada, pela chave de licença ou pelo arquivo no site dela. A resposta vem do nosso serviço, nunca da versão."
keywords: [verificar uma licença do LifeWell, conferir licença white-label, arquivo de licença]
topics: [white-label]
sidebar_position: 5
last_update:
  date: 2026-12-26
  author: Equipe LifeWell
sidebar_label: "Verificar uma licença"
---

# Verificar uma licença

Toda versão licenciada do LifeWell tem uma chave de licença e publica um arquivo em `/.well-known/lifewell-white-label-license.json` no próprio site. Qualquer um dos dois pode ser conferido na [página de verificação](https://lifewellapp.com/verify-license). A resposta vem do nosso serviço de licenciamento, nunca da versão que está sendo conferida.

## Pela chave

| Resposta | Significado |
|---|---|
| Ativa | A licença é válida. A página mostra para quem ela foi emitida, os sites, as plataformas e as datas. |
| Em configuração | A compra foi paga; a versão ainda não está no ar. |
| Revogada | Uma versão que usa esta chave não está licenciada. |
| Não há licença com esta chave | Compare a chave com o certificado. |
| Não é uma chave do LifeWell | As chaves começam com `LIFEWELL-`. |

## Pelo site

| Resposta | Significado |
|---|---|
| Licenciado | O arquivo de licença do site identifica uma licença ativa que cobre o site. |
| Não cobre este site | O arquivo identifica uma licença para outro endereço. |
| Não identifica uma licença válida | Uma versão que publica esse arquivo não está licenciada. |
| Sem arquivo de licença | O site não publica um arquivo de licença do LifeWell. |
| Não foi possível acessar | Tente novamente em alguns minutos. |

Se o próprio serviço de licenciamento não responder, isso não informa nada sobre a licença. Tente novamente em instantes.

Uma verificação mostra somente campos públicos. Nenhum endereço de e-mail nem preço é mostrado.

## Dentro de uma versão licenciada

Uma versão licenciada confere a própria chave uma vez quando é iniciada e de novo quando é reaberta. Se a licença for revogada ou não cobrir o site, a versão mostra que a licença não está ativa. Nada do que alguém registrou é excluído, e uma falha do nosso lado nunca impede uma versão de funcionar.
