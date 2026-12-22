---
slug: connect-lifewell-to-other-apps
title: "Feeds de calendário, a API, MCP e webhooks"
authors:
  - name: "Equipe LifeWell"
    title: "As pessoas que desenvolvem e mantêm o LifeWell"
    url: https://lifewell.aoneahsan.com
    image_url: /img/logo.svg
topics: [lifewell, release]
description: "Desde 19 de novembro de 2026 seu registro no LifeWell pode alcançar outros apps: feeds de calendário, tokens de acesso para a API, um servidor MCP para assistentes de IA e webhooks."
---

Em 19 de novembro de 2026 o LifeWell ativou quatro formas de algo fora do app alcançar seu registro, junto com a autenticação em duas etapas para protegê-lo. Nenhuma fica ativa até você abrir, e cada uma se fecha pela mesma página.

{/* truncate */}

## Quatro portas, cada uma aberta por você

As quatro ficam em **Configurações → Outros aplicativos**.

- **Feeds de calendário.** Um endereço somente leitura que o seu app de calendário assina, para que os eventos do LifeWell apareçam com o resto da semana no Google Agenda, no Calendário da Apple ou no Outlook. O app de calendário não consegue alterá-los. [Feeds de calendário](/developers/calendar-feeds).
- **Tokens de acesso e a API.** Um token criado por você, com as permissões e a data de validade que você escolhe, deixa um script ler ou alterar seu registro pela API `/v1`. Um arquivo OpenAPI descreve cada rota. [A API do LifeWell](/developers/api).
- **Um assistente de IA, via MCP.** Claude, ChatGPT, Claude Code ou Cursor podem ler e alterar seu registro quando você pede. Você entra no LifeWell e escolhe numa página de consentimento o que ele pode fazer; exclusões são confirmadas antes. [Conectar um assistente de IA](/developers/mcp).
- **Webhooks.** Uma mensagem assinada para um endereço seu sempre que algo muda no seu registro, reenviada por pouco mais de um dia se o seu servidor não responder. [Webhooks](/developers/webhooks).

## Autenticação em duas etapas

A autenticação em duas etapas pede um código de seis dígitos de um app autenticador depois do login com o Google, então quem entrar na sua conta Google ainda não consegue abrir seu registro. Ela é opcional para você e obrigatória para quem administra o painel de administração. Ative em **Configurações → Segurança**; [Autenticação em duas etapas](/developers/two-step-sign-in) mostra o passo a passo.

Cada mudança nessas quatro portas aparece, da mais recente à mais antiga, no [histórico de mudanças para desenvolvedores](/developers/changelog).
