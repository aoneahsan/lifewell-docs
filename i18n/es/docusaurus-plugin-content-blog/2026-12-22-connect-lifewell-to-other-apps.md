---
slug: connect-lifewell-to-other-apps
title: "Calendarios compartidos, la API, MCP y webhooks"
authors:
  - name: "El equipo de LifeWell"
    title: "Las personas que crean y mantienen LifeWell"
    url: https://lifewellapp.com
    image_url: /img/icon-robin.svg
topics: [lifewell, release]
description: "Desde el 19 de noviembre de 2026 tu registro puede llegar a otras aplicaciones: calendarios compartidos, claves para la API, un servidor MCP y webhooks."
---

El 19 de noviembre de 2026 LifeWell activó cuatro maneras de que algo de fuera de la aplicación llegue a tu registro, junto con
la verificación en dos pasos para protegerlo. Ninguna está activa hasta que la abres, y cada una se cierra desde la misma página.

{/* truncate */}

## Cuatro puertas, y cada una la abres tú

Las cuatro están en **Ajustes → Otras aplicaciones**.

- **Calendarios compartidos.** Una dirección de solo lectura a la que se suscribe tu aplicación de calendario, para que los
  eventos de LifeWell se vean junto al resto de tu semana en Google Calendar, Apple Calendar u Outlook. La aplicación de
  calendario no puede cambiarlos. [Calendarios compartidos](/developers/calendar-feeds).
- **Claves de acceso y la API.** Una clave que creas, con los permisos que marcas y la fecha de caducidad que eliges, permite que
  un script lea o cambie tu registro a través de la API `/v1`. Un archivo OpenAPI describe todas las rutas.
  [La API de LifeWell](/developers/api).
- **Un asistente de IA, mediante MCP.** Claude, ChatGPT, Claude Code o Cursor pueden leer y cambiar tu registro cuando se lo
  pides. Inicias sesión en LifeWell y eliges, en una página de consentimiento, qué puede hacer; una eliminación espera hasta que
  la confirmas en LifeWell. [Conectar un asistente de IA](/developers/mcp).
- **Webhooks.** Un mensaje firmado a una dirección tuya cada vez que algo cambia en tu registro. Si tu servidor no responde, se
  vuelve a intentar durante algo más de un día. [Webhooks](/developers/webhooks).

## Verificación en dos pasos

La verificación en dos pasos pide un código de seis dígitos de una aplicación de autenticación después de que inicias sesión con
Google, así que quien entre en tu cuenta de Google sigue sin poder abrir tu registro. Para ti es opcional; para quienes manejan
el panel de administración es obligatoria. Actívala en **Ajustes → Seguridad**;
[Verificación en dos pasos](/developers/two-step-sign-in) lo explica paso a paso.

Cada cambio en estas cuatro puertas figura, del más reciente al más antiguo, en los
[cambios para desarrolladores](/developers/changelog).
