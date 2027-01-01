---
title: Calendario y citas
description: "Un solo calendario para citas, recordatorios, cumpleaños, días del ciclo y medicamentos, con lo que querías preguntar en una cita y en qué quedó."
keywords: [calendario de lifewell, registro de citas, lista de preguntas para una cita, citas médicas]
topics: [features, everyday]
sidebar_position: 1
---

# Calendario y citas \{#calendar-and-appointments}

## El calendario \{#the-calendar}

`/calendar` muestra por mes las citas, los recordatorios, los cumpleaños, los días del ciclo y los medicamentos. Es un solo
calendario, no uno médico junto a uno personal, porque la semana no llega dividida en dos. En un teléfono, los próximos tres
días ocupan el lugar del mes.

**Añadir algo** crea una entrada, que puede repetirse cada día, semana, mes o año. Los cumpleaños vienen de tu lista de
personas, los hitos de un niño de su propio registro y las dosis de tus medicamentos, así que no los escribes dos veces. Un
próximo período es una estimación a partir de tus últimos seis ciclos, no un hecho.

## Las citas \{#appointments}

`/appointments` muestra solo las citas: las de los próximos 400 días, de la más cercana a la más lejana. El calendario te dice
qué hay cada día; esta página te muestra qué falta por preparar.

Al abrir una cita encuentras:

- cuándo y dónde es, y con quién;
- **Lo que querías preguntar** y **Lo que debes llevar**, dos listas que puedes ampliar y marcar;
- **Notas**, para cualquier otra cosa que quieras tener a mano ese día. Una lista con viñetas en las notas se convierte en las
  preguntas por hacer.

Las listas son la parte que suele escribirse detrás de un sobre y perderse entre el estacionamiento y el consultorio. Después
se quedan con la cita, junto a lo que salió de ella.

## Después de la cita \{#afterwards}

Desde el día de la cita, **Anotar cómo fue** abre un solo campo, **En qué quedó**. Solo tú lo ves: no lo ve nadie con quien
compartas tu calendario, y no está en el calendario compartido, ni en la API, ni en un webhook. [Buscar](./search.md) sí lo
encuentra.

Las citas pasadas de los últimos 400 días están plegadas al final de `/appointments`.

## Cambiar una entrada o eliminarla \{#changing-an-entry-or-deleting-it}

**Editar** cambia cualquier parte de una entrada. Una que se repite cambia en todas sus fechas, y todas ellas comparten la misma
anotación.

**Eliminar** pregunta primero. La entrada desaparece para siempre, con todo lo que escribiste en ella, y una que se repite se va
con todas sus fechas, también las pasadas.

LifeWell no reservó ninguna de estas citas y no puede cambiarlas. Para mover una, llama a quien la programó y después cambia tú
la fecha aquí.

## Recordatorios \{#reminders}

El formulario ofrece un recordatorio una hora antes de una cita con hora. En Android puede llegar una alerta del dispositivo
cuando las notificaciones están disponibles y permitidas. La web guarda el evento sin alerta del dispositivo. Consulta
[Recordatorios](./reminders.md).

## Qué aparece en la exportación \{#what-is-in-the-export}

Las entradas del calendario se exportan como **Calendario**, con sus notas y en qué quedó cada una. Las dos listas se exportan
como **Notas de citas**. Ambos aparecen en las exportaciones JSON y CSV; las listas no están en el resumen PDF. Las entradas
tienen fecha, así que un intervalo de fechas más corto en una exportación también las limita. Consulta
[el formato de exportación](../reference/export-format.md).

## Qué no hace \{#what-this-is-not}

No hay conexión con Google Calendar, Outlook ni otro calendario externo. LifeWell no lee ni escribe nada en
ellos. Una cita de LifeWell permanece en LifeWell.

Lo que sí puedes hacer es suscribirte desde uno de ellos: un [calendario compartido de LifeWell, de solo lectura](../developers/calendar-feeds.md), muestra allí tus fechas, y nada
vuelve en sentido contrario.
