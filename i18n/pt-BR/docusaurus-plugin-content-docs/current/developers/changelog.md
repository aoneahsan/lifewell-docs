---
title: Histórico de mudanças para desenvolvedores
description: "Todas as mudanças na API, no servidor MCP, nos webhooks e nos feeds de calendário do LifeWell, com data. A versão da API fica no endereço, hoje em /v1."
keywords: [histórico da API do LifeWell, mudanças na API do LifeWell, versões da API]
topics: [developers, changelog]
sidebar_position: 8
last_update:
  date: 2026-12-26
  author: Equipe LifeWell
---

# Histórico de mudanças para desenvolvedores

Todas as mudanças na API do LifeWell, no servidor MCP, nos webhooks e nos feeds de calendário estão listadas aqui, da mais recente à mais antiga. A versão da API faz parte do endereço dela, `/v1`, e o [arquivo OpenAPI](./api.md#where-is-the-full-reference) sempre descreve a versão em que está.

As mudanças no próprio aplicativo estão no [histórico principal](../about/changelog.md).

## Dezembro de 2026 \{#december-2026}

- **Sua conta.** Uma chave e um aplicativo conectado podem receber `account:read`. `GET /v1/account` e a ferramenta do assistente `list_account` respondem com seu nome, seu plano e seu idioma, e com mais nada sobre sua conta.
- **Compromissos.** Um evento traz `with_name`: com quem é, como você digitou, quando não é ninguém da sua lista de pessoas.
- **Chaves de acesso.** O LifeWell envia um e-mail a você uma semana antes de uma chave expirar.
- **O endereço do LifeWell.** A página de conexão e a página em que você confirma uma exclusão agora ficam em `https://lifewellapp.com`. O endereço base da API, o endereço do servidor MCP e os endereços dos seus feeds não mudaram.

## 27 de novembro de 2026 \{#27-november-2026}

- **Feeds de calendário.** Um feed leva todas as repetições de um item e os aniversários tirados da data de nascimento das suas pessoas.

## 26 de novembro de 2026 \{#26-november-2026}

- **Repetir sem duplicar.** `Idempotency-Key` vale em toda solicitação que adiciona algo: em até 24 horas, o mesmo valor e o mesmo corpo devolvem o primeiro registro.

## 20 de novembro de 2026 \{#20-november-2026}

- **Webhooks.** Uma única mensagem que falha oito vezes não desativa mais o endereço dela. Um endereço é desativado com `410 Gone` ou quando nada chega durante cinco dias.
- **Erros.** O que as regras do próprio LifeWell recusam é respondido com `409` ou outro `4xx` que diz o motivo, onde antes vinha `500`.

## 19 de novembro de 2026

- Ativados no LifeWell: chaves de acesso (Configurações → Outros aplicativos), a API `/v1` com seu arquivo OpenAPI, o servidor MCP para assistentes de IA, webhooks, feeds de calendário e o acesso em duas etapas (Configurações → Segurança).
