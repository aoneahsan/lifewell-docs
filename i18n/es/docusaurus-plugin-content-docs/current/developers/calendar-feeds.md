---
title: "Calendarios compartidos para Google, Apple y Outlook"
description: Suscríbete a tu calendario de LifeWell desde Google Calendar, Apple Calendar u Outlook con una dirección de solo lectura, y desactívala cuando quieras.
keywords: [calendario compartido de lifewell, suscribirse al calendario de lifewell, feed ics, suscripción de google calendar]
topics: [developers, calendar]
sidebar_position: 6
last_update:
  date: 2026-12-26
  author: El equipo de LifeWell
sidebar_label: "Calendarios compartidos"
---

# Calendarios compartidos \{#calendar-feeds}

Un calendario compartido pone tu calendario de LifeWell dentro de la aplicación de calendario que ya usas. Lo creas en **Ajustes → Otras aplicaciones →
Calendarios compartidos**, copias su dirección y te suscribes a ella desde Google Calendar, Apple Calendar, Outlook o cualquier aplicación que acepte una
suscripción `.ics`. Es de solo lectura: tu aplicación de calendario muestra los eventos de LifeWell y no puede cambiarlos.

## ¿Cómo me suscribo? \{#how-do-i-subscribe}

1. En LifeWell, abre **Ajustes → Otras aplicaciones → Calendarios compartidos** y elige **Crear un calendario compartido**. Debes haber iniciado sesión
   durante los últimos 10 minutos; si hace más tiempo, LifeWell te pide que inicies sesión de nuevo y te trae de vuelta.
2. Copia la dirección que te da.
3. En tu aplicación de calendario, añade un calendario **desde una URL** (Google Calendar lo llama *Desde URL*; Apple Calendar, *Nueva suscripción a
   calendario*) y pega la dirección.

Cada cuánto se consulta la dirección lo decide tu aplicación de calendario, no LifeWell. Algunas la consultan cada pocos minutos y Google Calendar puede tardar
horas, así que un cambio que haces en LifeWell puede tardar en aparecer allí.

## ¿Qué contiene un calendario compartido? \{#what-does-the-feed-contain}

Las citas, los recordatorios, los cumpleaños y los planes que guardaste en tu [calendario de LifeWell](../features/calendar-and-appointments.md), con sus
repeticiones, y los cumpleaños que salen de la fecha de nacimiento de las personas que no llevan la marca “En su memoria”. Abarca desde hace 90 días hasta
unos 13 meses por delante, con un máximo de 2000 fechas. No incluye las horas de los medicamentos, las estimaciones del ciclo ni los hitos de un bebé, que
LifeWell calcula. Cada entrada lleva su título, su día, su hora y su duración. El lugar, con quién es y tus notas se quedan fuera, y a nada más de tu
registro se puede llegar desde un calendario compartido.

Las horas se mantienen como hora local, igual que en LifeWell: *el dentista a las 09:30* seguirá a las
09:30 donde estés, sin desplazarse al cambiar de zona horaria.

## ¿La dirección es secreta? \{#is-the-address-a-secret}

Sí. Las aplicaciones de calendario no pueden enviar un token, así que la credencial forma parte de la dirección: quien tenga la dirección puede leer ese
calendario. Por eso está hecho para dar lo menos posible:

- llega a **un solo calendario**, de solo lectura, y a nada más de tu registro;
- no es una clave de acceso y no sirve en la [API](./api.md);
- solo puedes volver a verla con la misma [regla de los 10 minutos](./authentication.md#can-i-see-a-token-again) que una clave;
- LifeWell te envía un correo cada vez que se crea un calendario compartido.

Si una dirección llegó a donde no debía, desactiva ese calendario compartido y crea otro.

## ¿Cómo detengo un calendario compartido? \{#how-do-i-stop-a-feed}

Pulsa **Desactivar este calendario** dos veces. Desde ese momento la dirección responde `404`, y tu aplicación de calendario quita los eventos la próxima vez
que la consulta. Crea un calendario compartido para cada aplicación desde la que te suscribes: así, al desactivar uno, los demás siguen funcionando.
