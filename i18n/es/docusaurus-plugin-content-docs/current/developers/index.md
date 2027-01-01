---
title: Conectar LifeWell con otras aplicaciones
description: "Cuatro formas de llegar a tu registro desde fuera de LifeWell, y las abres tú: calendarios compartidos, claves de acceso, un asistente de IA y webhooks."
keywords: [conectar lifewell con otras aplicaciones, api de lifewell, mcp de lifewell, webhooks de lifewell, calendario compartido de lifewell]
topics: [developers, api]
sidebar_position: 1
last_update:
  date: 2026-12-26
  author: El equipo de LifeWell
---

# Conectar LifeWell con otras aplicaciones \{#connect-lifewell-to-other-apps}

Cuatro cosas de fuera de LifeWell pueden llegar a tu registro, y cada una entra por su propia puerta: una **aplicación de calendario** por un calendario
compartido, un **script** por una clave de acceso, un **asistente de IA** por MCP y **otra aplicación** por webhooks. Todas las puertas las abres tú, desde
**Ajustes → Otras aplicaciones**, y todas se pueden volver a cerrar en la misma página.

## ¿Para qué sirve? \{#what-is-this-for}

Sobre todo para algo muy corriente: ver lo que guarda LifeWell sin abrir LifeWell. Tu árbol familiar en otra aplicación que ya usas. Tus citas en el calendario de tu
teléfono, junto a tus reuniones de trabajo, y no en un segundo calendario que tienes que acordarte de mirar.

## ¿Qué puerta necesito? \{#which-door-do-i-need}

| Quieres | Usa | Puede | Empieza aquí |
|---|---|---|---|
| Poner el calendario de LifeWell en Google Calendar, Apple Calendar u Outlook | Un calendario compartido | Leer tu calendario, y nada más | [Calendarios compartidos](./calendar-feeds.md) |
| Leer o cambiar tu registro desde tu propio código | Una clave de acceso y la API | Lo que marcaste al crear la clave | [Autenticación](./authentication.md) y después [la API](./api.md) |
| Preguntar a Claude, ChatGPT, Claude Code o Cursor por tu registro | El servidor MCP | Lo que marcaste en la página de conexión | [Asistentes de IA (MCP)](./mcp.md) |
| Avisar a otra aplicación en cuanto algo cambia | Webhooks | Recibir eventos; no puede leer nada más | [Webhooks](./webhooks.md) |

## ¿Qué se mantiene en cualquiera de las cuatro? \{#what-stays-true-whichever-door-you-use}

- **Nada está abierto hasta que tú lo abres.** Una cuenta nueva no tiene ninguna clave, ningún calendario compartido, ninguna conexión y ningún webhook.
- **Eliminar nunca se da por incluido.** Eliminar es un permiso aparte, desactivado salvo que lo marques. Una clave que lo tiene elimina de inmediato; una
  aplicación o un asistente de IA no puede eliminar nada sin que tú lo confirmes dentro de LifeWell.
- **Puedes ver todo lo que tiene una forma de entrar.** Ajustes → Otras aplicaciones enumera todas las claves, aplicaciones conectadas, webhooks y
  calendarios compartidos, y dice cuándo se usó por última vez cada clave y cada aplicación.
- **Tu registro sigue siendo solo tuyo.** Cada solicitud se responde como si fueras tú, con las mismas reglas que deciden qué puedes ver en la aplicación. Nada llega
  al registro de otra persona.

La verificación en dos pasos protege todo esto: con ella activada, crear una clave, volver a mostrarla o permitir que una aplicación cambie algo pide un
código de tu teléfono. Consulta [Verificación en dos pasos](./two-step-sign-in.md).

## ¿Qué cambió? \{#what-changed}

Todos los cambios en la API, el servidor MCP, los webhooks y los calendarios compartidos están en [Cambios para desarrolladores](./changelog.md).
