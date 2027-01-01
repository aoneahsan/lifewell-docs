---
title: Conecte o LifeWell a outros aplicativos
description: "Quatro formas de algo de fora chegar ao seu registro no LifeWell: feeds de calendário, chaves de acesso, um assistente de IA pelo MCP e webhooks."
keywords: [conectar o LifeWell a outros aplicativos, API do LifeWell, MCP do LifeWell, webhooks do LifeWell, feed de calendário do LifeWell]
topics: [developers, api]
sidebar_position: 1
last_update:
  date: 2026-12-26
  author: Equipe LifeWell
---

# Conecte o LifeWell a outros aplicativos

Quatro coisas de fora do LifeWell podem chegar ao seu registro, e cada uma entra por sua própria porta: um **aplicativo de calendário**, por um feed; um **script**, por uma chave de acesso; um **assistente de IA**, pelo MCP; e **outro aplicativo**, por webhooks. É você quem abre cada porta, em **Configurações → Outros aplicativos**, e pode fechá-la na mesma página.

## Para que serve isto?

Em geral, para um desejo bem comum: ver o que o LifeWell guarda sem abrir o LifeWell. Sua árvore genealógica em outro aplicativo que você já usa. Seus compromissos no calendário do celular, ao lado das reuniões de trabalho, e não em um segundo calendário que você precisa se lembrar de consultar.

## De qual porta eu preciso?

| Você quer | Use | Ela pode | Comece aqui |
|---|---|---|---|
| Levar o calendário do LifeWell para o Google Agenda, o Calendário da Apple ou o Outlook | Um feed de calendário | Ler seu calendário, e mais nada | [Feeds de calendário](./calendar-feeds.md) |
| Ler ou alterar seu registro com seu próprio código | Uma chave de acesso e a API | O que você marcou ao criar a chave | [Chaves de acesso e autenticação](./authentication.md), depois [a API](./api.md) |
| Perguntar ao Claude, ao ChatGPT, ao Claude Code ou ao Cursor sobre seu registro | O servidor MCP | O que você marcou na página de conexão | [Assistentes de IA (MCP)](./mcp.md) |
| Avisar outro aplicativo no momento em que algo muda | Webhooks | Receber eventos; não pode ler mais nada | [Webhooks](./webhooks.md) |

## O que vale para qualquer uma das portas?

- **Nada fica aberto até você abrir.** Uma conta nova não tem chave, feed, conexão nem webhook.
- **A exclusão nunca vem junto.** Excluir é uma permissão separada, desmarcada até você marcar. Uma chave que tem essa permissão exclui na hora; um aplicativo ou um assistente de IA não pode excluir nada sem que você confirme dentro do LifeWell.
- **Você vê tudo o que tem como entrar.** Configurações → Outros aplicativos lista todas as chaves, aplicativos conectados, webhooks e feeds e diz quando cada chave e cada aplicativo foi usado pela última vez.
- **Seu registro continua sendo só seu.** Cada solicitação é respondida em seu nome, pelas mesmas regras que decidem o que você pode ver no aplicativo. Nada chega ao registro de outra pessoa.

O acesso em duas etapas protege tudo isso: com ele ativado, criar uma chave, mostrá-la de novo ou deixar um aplicativo alterar qualquer coisa exige um código do seu celular. Veja [Acesso em duas etapas](./two-step-sign-in.md).

## O que mudou?

Toda mudança na API, no servidor MCP, nos webhooks e nos feeds está no [histórico de mudanças para desenvolvedores](./changelog.md).
