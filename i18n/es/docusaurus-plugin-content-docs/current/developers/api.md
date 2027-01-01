---
title: "La API de LifeWell: REST y OpenAPI"
description: "La API REST de LifeWell: una dirección base, listas por cursor de 20 filas por página y 50 como máximo, y el archivo OpenAPI que describe cada ruta."
keywords: [api de lifewell, api rest de lifewell, openapi, paginación de api, next_cursor]
topics: [developers, api, reference]
sidebar_position: 3
last_update:
  date: 2026-12-26
  author: El equipo de LifeWell
sidebar_label: "La API de LifeWell"
---

# La API de LifeWell \{#the-lifewell-api}

La API de LifeWell es una API REST con una sola dirección base. Todas sus rutas y todos sus campos se describen en un archivo OpenAPI legible por
programas, y la referencia es ese archivo, no esta página. Aquí encuentras dónde está, cómo leerlo y las reglas que siguen todas las rutas.

## ¿Cuál es la dirección base? \{#what-is-the-base-address}

```text
https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1
```

El `v1` del final es la versión de la API. Cada solicitud necesita una clave de acceso o una conexión de aplicación; consulta
[Autenticación](./authentication.md). Llámala desde un script o un servidor: una solicitud que viene de una página de otro sitio web se rechaza.

```bash
curl -H "Authorization: Bearer $LIFEWELL_KEY" \
  https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/token
```

`/v1/token` es una buena primera solicitud: dice qué permisos tiene la clave, y cualquier clave puede hacerla. Con el permiso `account:read`,
`/v1/account` responde con tu nombre, tu plan y tu idioma.

## ¿Dónde está la referencia completa? \{#where-is-the-full-reference}

| Archivo | Dirección | Cómo leerlo |
|---|---|---|
| OpenAPI 3.1 en JSON | [`/v1/openapi.json`](https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/openapi.json) | Swagger UI, Redocly, Postman, Insomnia u otro lector o generador de clientes OpenAPI |
| Lo mismo en Markdown, con los eventos de webhook de cada parte | [`/v1/openapi.md`](https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/openapi.md) | Un navegador, un editor de texto o un asistente de IA donde lo pegues |

Ninguno de los dos necesita una clave. Ambos se generan de la misma fuente que la propia API, así que no pueden describir una ruta que no existe ni
omitir una que sí existe. En este sitio no hay una página por recurso; el detalle está en el archivo.

## ¿Cómo leo el archivo OpenAPI? \{#how-do-i-read-the-openapi-file}

Tres partes del archivo responden la mayoría de las preguntas:

- **`paths`:** cada ruta, su método, el permiso que necesita y los filtros y órdenes que admite una lista.
- **`components.schemas`:** todos los campos que puede llevar una respuesta, con su tipo. Un campo que no aparece ahí nunca se envía.
- **`components.securitySchemes`:** las dos formas de entrar, una clave de acceso y OAuth.

Las partes de tu registro a las que llega la API, y los campos de cada una, son exactamente los que enumera el archivo. A lo que no está en él no se puede
llegar, y es así a propósito.

## ¿Cómo funciona la paginación? \{#how-does-pagination-work}

Todas las listas se dividen en páginas:

- **20 filas por página** si no pides otra cosa, y **50 como máximo**. El número lo fija `limit`.
- Una página que tiene más detrás lleva un `next_cursor`, dentro de `meta`. Envía ese valor como `cursor` para obtener la página siguiente.
- En la última página, `next_cursor` es `null`.

Un cursor es un marcador, no un número de página, así que una fila que se añade mientras lees no desplaza todo lo demás.

## ¿Cómo reintento sin añadir algo dos veces? \{#how-do-i-retry-without-adding-something-twice}

Envía un encabezado `Idempotency-Key`, con cualquier cadena única de hasta 128 caracteres, en una solicitud que añada algo. Si la respuesta nunca te llegó, repite la misma solicitud con la misma cadena antes de 24 horas: recibes el primer registro y nada se añade dos veces. La misma cadena con otro
cuerpo se rechaza con `409`.

## ¿Y los límites de solicitudes y los errores? \{#what-about-rate-limits-and-errors}

Son iguales para todas las rutas. Se explican en [Autenticación](./authentication.md#what-are-the-rate-limits).
