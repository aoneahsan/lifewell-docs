---
slug: connect-lifewell-to-other-apps
title: "Feeds de calendário, a API, MCP e webhooks"
authors:
  - name: "Equipe LifeWell"
    title: "As pessoas que desenvolvem e mantêm o LifeWell"
    url: https://lifewellapp.com
    image_url: /img/icon-robin.svg
topics: [lifewell, release]
description: "Desde 19 de novembro de 2026, seu registro no LifeWell chega a outros aplicativos: feeds de calendário, chaves para a API, um servidor MCP e webhooks."
---

Em 19 de novembro de 2026, o LifeWell ativou quatro formas de algo de fora do aplicativo chegar ao seu registro, junto com o acesso em duas etapas para protegê-lo. Nenhuma delas fica ativa até você abri-la, e cada uma se fecha na mesma página.

{/* truncate */}

## Quatro portas, cada uma aberta por você

As quatro ficam em **Configurações → Outros aplicativos**.

- **Feeds de calendário.** Um endereço somente leitura que o seu aplicativo de calendário assina, para que os eventos do LifeWell apareçam ao lado do resto da sua semana no Google Agenda, no Calendário da Apple ou no Outlook. O aplicativo de calendário não pode alterá-los. [Feeds de calendário](/developers/calendar-feeds).
- **Chaves de acesso e a API.** Uma chave que você cria, com as permissões que marca e a validade que escolhe, permite que um script leia ou altere seu registro pela API `/v1`. Um arquivo OpenAPI descreve cada rota. [A API do LifeWell](/developers/api).
- **Um assistente de IA, pelo MCP.** Claude, ChatGPT, Claude Code ou Cursor podem ler e alterar seu registro quando você pede. Você entra no LifeWell e escolhe, em uma página de conexão, o que o assistente pode fazer; uma exclusão espera até você confirmá-la no LifeWell. [Conectar um assistente de IA](/developers/mcp).
- **Webhooks.** Uma mensagem assinada para um endereço seu a cada vez que algo muda no seu registro, reenviada por pouco mais de um dia se o seu servidor não responder. [Webhooks](/developers/webhooks).

## Acesso em duas etapas

O acesso em duas etapas pede um código de seis dígitos de um aplicativo autenticador depois que você entra com o Google, então quem conseguir entrar na sua Conta do Google ainda não consegue abrir seu registro. Ele é opcional para você e obrigatório para quem cuida do painel administrativo. Ative em **Configurações → Segurança**; a página [Acesso em duas etapas](/developers/two-step-sign-in) mostra o passo a passo.

Cada mudança nessas quatro portas está listada, da mais nova para a mais antiga, no [histórico de mudanças para desenvolvedores](/developers/changelog).
