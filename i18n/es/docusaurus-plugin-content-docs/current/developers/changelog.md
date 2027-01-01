---
title: Cambios para desarrolladores
description: "Los cambios en la API, el servidor MCP, los webhooks y los calendarios compartidos de LifeWell, con fecha y los más recientes primero. Hoy la API es /v1."
keywords: [cambios en la api de lifewell, historial de la api de lifewell, versiones de api]
topics: [developers, changelog]
sidebar_position: 8
last_update:
  date: 2026-12-26
  author: El equipo de LifeWell
---

# Cambios para desarrolladores \{#developer-changelog}

Aquí aparecen todos los cambios en la API, el servidor MCP, los webhooks y los calendarios compartidos de LifeWell, empezando por los más recientes. La versión de
la API forma parte de su dirección (`/v1`), y el [archivo OpenAPI](./api.md#where-is-the-full-reference)
describe siempre la versión a la que pertenece.

Los cambios de la propia aplicación están en el [historial de cambios principal](../about/changelog.md).

## Diciembre de 2026 \{#december-2026}

- **Tu cuenta.** Una clave y una aplicación conectada pueden tener el permiso `account:read`. `GET /v1/account` y la herramienta `list_account` del
  asistente responden con tu nombre, tu plan y tu idioma, y con nada más de tu cuenta.
- **Citas.** Un evento lleva `with_name`: con quién es, tal como lo escribiste, cuando no es nadie de Personas.
- **Claves de acceso.** LifeWell te escribe una semana antes de que caduque una clave.
- **La dirección de LifeWell.** La página de conexión y la página donde confirmas una eliminación están ahora en `https://lifewellapp.com`. No cambiaron la
  dirección base de la API, la del servidor MCP ni las de tus calendarios compartidos.

## 27 de noviembre de 2026 \{#27-november-2026}

- **Calendarios compartidos.** Un calendario compartido lleva todas las repeticiones de una entrada, y los cumpleaños que salen de la fecha de nacimiento
  de las personas que tienes en Personas.

## 26 de noviembre de 2026 \{#26-november-2026}

- **Reintentos seguros.** `Idempotency-Key` se respeta en toda solicitud que añade algo: durante 24 horas, el mismo valor con el mismo cuerpo devuelve el
  primer registro.

## 20 de noviembre de 2026 \{#20-november-2026}

- **Webhooks.** Un solo mensaje que falla ocho veces ya no desactiva su dirección. Una dirección se desactiva con `410 Gone`, o cuando no ha llegado nada
  durante cinco días.
- **Errores.** Lo que rechazan las propias reglas de LifeWell se responde con `409` u otro `4xx` que dice por qué, donde antes era un `500`.

## 19 de noviembre de 2026 \{#19-november-2026}

- Se activaron en LifeWell las claves de acceso (Ajustes → Otras aplicaciones), la API `/v1` con su archivo OpenAPI, el servidor MCP para asistentes de IA,
  los webhooks, los calendarios compartidos y la verificación en dos pasos (Ajustes → Seguridad).
