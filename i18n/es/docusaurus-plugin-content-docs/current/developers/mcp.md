---
title: Conectar un asistente de IA (MCP)
description: "Conecta Claude, ChatGPT, Claude Code o Cursor a tu registro de LifeWell por MCP: la página de conexión, cómo confirmas una eliminación y cómo desconectar."
keywords: [servidor mcp de lifewell, conectar claude a lifewell, conector de chatgpt, mcp de claude code, mcp de cursor]
topics: [developers, mcp, ai]
sidebar_position: 4
last_update:
  date: 2026-12-26
  author: El equipo de LifeWell
---

# Conectar un asistente de IA (MCP) \{#connect-an-ai-assistant-mcp}

El servidor MCP de LifeWell permite que un asistente de IA lea y cambie tu registro cuando se lo pides: *¿quién de mi familia cumple años este mes?*, *añade
al dentista el jueves a las nueve y media*. Le das una dirección al asistente, inicias sesión en LifeWell y marcas en la página de conexión qué puede hacer.
Funciona con Claude, ChatGPT, Claude Code, Cursor y cualquier otro asistente compatible con MCP.

Lo que lee llega a la empresa del asistente: Anthropic para Claude y Claude Code, OpenAI para ChatGPT y Anysphere para Cursor. Sus propias condiciones
regulan lo que conservan.

## ¿Cuál es la dirección? \{#what-is-the-address}

```text
https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/mcp
```

La misma dirección está en **Ajustes → Otras aplicaciones → Asistentes de IA**, con un botón para copiarla. Nunca pegas una clave en un asistente: a partir de
esta dirección encuentra el inicio de sesión de LifeWell y te lleva allí.

## ¿Cómo conecto cada asistente? \{#how-do-i-connect-each-assistant}

Los menús de estas aplicaciones cambian de una versión a otra. Si un paso de abajo no coincide con lo que ves, busca **Connectors** o **Conectores** en los ajustes de la
aplicación.

### Claude \{#claude}

1. En Claude, abre **Settings → Connectors** y elige **Add custom connector**.
2. Ponle LifeWell como nombre y pega la dirección de arriba.
3. Claude abre una página de LifeWell donde eliges qué puede ver y cambiar. Marca solo lo que quieras permitirle y pulsa **Permitir**.

### ChatGPT \{#chatgpt}

1. En ChatGPT, abre **Configuración → Aplicaciones y conectores** y elige **Crear**. En algunas cuentas hay que activar antes el modo de desarrollador.
2. Ponle LifeWell como nombre, pega la dirección de arriba y deja OAuth como método de inicio de sesión.
3. ChatGPT te lleva a la página de conexión de LifeWell. Marca lo que puede usar y pulsa **Permitir**.

### Claude Code \{#claude-code}

```bash
claude mcp add --transport http lifewell https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/mcp
```

Después abre Claude Code, escribe `/mcp`, elige **lifewell** y luego **Authenticate**. El navegador abre la página de conexión de LifeWell. Marca lo que puede
usar y pulsa **Permitir**.

### Cursor \{#cursor}

En Cursor, abre **Settings → MCP** y elige **Add new MCP server**. Pega esto en el archivo que se abre y guárdalo:

```json
{
  "mcpServers": {
    "lifewell": {
      "url": "https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/mcp"
    }
  }
}
```

Cursor muestra lifewell como pendiente de inicio de sesión. Púlsalo, marca lo que puede usar en la página de LifeWell y pulsa **Permitir**.

## ¿Qué pregunta la página de conexión? \{#what-does-the-consent-page-ask}

Antes de que un asistente llegue a tu registro, LifeWell te muestra, en `https://lifewellapp.com/oauth/consent`:

- **qué aplicación lo pide** y la dirección a la que te devolverá. Si no es donde comenzaste, pulsa **Denegar**;
- **a qué cuenta de LifeWell** va a llegar; vale la pena mirarlo si tienes más de una;
- **qué puede ver**, **qué puede añadir y cambiar** y **qué puede eliminar**, escrito en frases, cada una con su propia casilla. Lo que puede ver viene marcado
  al abrirse la página, así que desmarca lo que no necesite; las otras dos cosas las marcas tú;
- un nombre que le pones tú a la conexión;
- **Permitir** y **Denegar**, uno al lado del otro.

Con la [verificación en dos pasos](./two-step-sign-in.md) activada, conectar un asistente pide un código. La única excepción es un navegador que le pediste a
LifeWell que recordara, mientras el asistente solo pueda leer. Nada se permite por ti: cada conexión nueva pasa por esta página.

El asistente ve solo las herramientas que permiten tus elecciones. Si marcas únicamente lo que puede ver, no tiene forma de cambiar nada.

## ¿Cómo se gestionan las eliminaciones? \{#how-are-deletes-handled}

Un asistente puede **preparar** una eliminación; solo tú puedes **llevarla a cabo**. Cuando le pides que quite algo, muestra qué se eliminaría y te da un enlace
a LifeWell. Lo confirmas allí, en LifeWell, en un plazo de 10 minutos, o no se elimina nada. Con la verificación en dos pasos activada, confirmar pide un código
nuevo. Una frase escondida en una página web o en un documento pegado no puede convencer al asistente de que elimine parte de tu registro, porque el asistente
no puede confirmar su propia solicitud.

Esto se aplica solo si en la página de conexión marcaste algo que puede eliminar. Sin eso, el asistente ni siquiera puede preparar una eliminación.

## ¿Cómo desconecto un asistente? \{#how-do-i-disconnect-an-assistant}

Abre **Ajustes → Otras aplicaciones → Aplicaciones conectadas** y pulsa **Desconectar** dos veces en su fila. Su acceso termina en la siguiente solicitud que
haga. La lista muestra qué puede hacer cada aplicación, cuándo se conectó y cuándo se usó por última vez, y una conexión nueva aparece allí en cuanto la
permites. LifeWell también te envía un correo cuando se conecta una aplicación. Para cambiar lo que puede hacer un asistente, desconéctalo y vuelve a
conectarlo.

## ¿Por qué no funciona? \{#why-is-it-not-working}

| Lo que ves | Qué hacer |
|---|---|
| El asistente pide que vuelvas a iniciar sesión | Su sesión caducó. Vuelve a iniciar sesión en LifeWell desde el asistente |
| Dice que le falta un permiso | No se le dio ese permiso. Desconéctalo, vuelve a conectarlo y márcalo en la página de conexión |
| LifeWell ya no está en su lista de herramientas, o fallan todas las llamadas | Se desconectó. Mira en **Aplicaciones conectadas** y vuelve a conectarlo si quieres recuperarlo |
| Una eliminación no hizo nada | No se confirmó en LifeWell en el plazo de 10 minutos. Pídela otra vez |
| Quieres saber qué ha estado haciendo | **Aplicaciones conectadas** muestra cuándo se usó por última vez cada aplicación |
