---
slug: connect-lifewell-to-other-apps
title: "Feeds de calendario, la API, MCP y webhooks"
authors:
  - name: "El equipo LifeWell"
    title: "Las personas que crean y mantienen LifeWell"
    url: https://lifewell.aoneahsan.com
    image_url: /img/logo.svg
topics: [lifewell, release]
description: "Desde el 19 de noviembre de 2026 tu registro de LifeWell puede llegar a otras apps: feeds de calendario, tokens de acceso para la API, un servidor MCP para asistentes de IA y webhooks."
---

El 19 de noviembre de 2026 LifeWell activó cuatro formas para que algo fuera de la app llegue a tu registro, junto con el inicio de sesión en dos pasos para protegerlo. Ninguna está activa hasta que la abres, y cada una se cierra desde la misma página.

{/* truncate */}

## Cuatro puertas, cada una abierta por ti

Las cuatro están en **Configuración → Otras aplicaciones**.

- **Feeds de calendario.** Una dirección de solo lectura a la que se suscribe tu app de calendario, para que los eventos de LifeWell aparezcan junto al resto de tu semana en Google Calendar, Calendario de Apple u Outlook. La app de calendario no puede cambiarlos. [Feeds de calendario](/developers/calendar-feeds).
- **Tokens de acceso y la API.** Un token que creas, con los permisos y la fecha de caducidad que eliges, deja que un script lea o cambie tu registro a través de la API `/v1`. Un archivo OpenAPI describe cada ruta. [La API de LifeWell](/developers/api).
- **Un asistente de IA, por MCP.** Claude, ChatGPT, Claude Code o Cursor pueden leer y cambiar tu registro cuando se lo pides. Inicias sesión en LifeWell y eliges en una página de consentimiento qué puede hacer; los borrados se confirman antes. [Conectar un asistente de IA](/developers/mcp).
- **Webhooks.** Un mensaje firmado a una dirección tuya cada vez que algo cambia en tu registro, reintentado durante algo más de un día si tu servidor no responde. [Webhooks](/developers/webhooks).

## Inicio de sesión en dos pasos

El inicio de sesión en dos pasos pide un código de seis dígitos de una app autenticadora después de entrar con Google, así que alguien que acceda a tu cuenta de Google sigue sin poder abrir tu registro. Es opcional para ti y obligatorio para quien gestiona el panel de administración. Actívalo en **Ajustes → Seguridad**; [Inicio de sesión en dos pasos](/developers/two-step-sign-in) explica cómo.

Cada cambio en estas cuatro puertas aparece, del más reciente al más antiguo, en los [cambios para desarrolladores](/developers/changelog).
