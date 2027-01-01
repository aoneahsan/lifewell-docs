---
title: "Día a día: calendario, notas y listas"
description: "Calendario, citas, notas, lugares guardados, recordatorios y la lista de compras: la semana corriente, que mantiene unido todo lo demás."
keywords: [calendario lifewell, citas, aplicación de notas, recordatorios, lista de compras]
topics: [domains, everyday]
sidebar_position: 4
sidebar_label: "Día a día"
---

# Día a día \{#everyday}

La semana corriente. No es el área más interesante, y es la que mantiene unido todo lo demás.

## Calendario y citas \{#calendar-and-appointments}

`/calendar` es el mes y `/appointments` es la lista. Cada cita lleva dos listas, lo que querías preguntar y lo que debes
llevar: justo lo que suele anotarse al dorso de un sobre y perderse.

Consulta [Calendario y citas](../features/calendar-and-appointments.md).

Para ver estas fechas en la aplicación de calendario que ya usas, crea un [calendario compartido de solo lectura](../developers/calendar-feeds.md).

## Notas \{#notes}

`/notes` guarda notas escritas, en carpetas de un solo nivel. Conviene saber dos cosas de ellas:

- **La marca bajo una nota dice *Guardado* solo cuando el servidor ya la tiene.** Si no se pudo guardar, también lo dice, y
  puedes copiar el texto.
- **Eliminar una carpeta nunca elimina sus notas.** Salen de la carpeta y se quedan en tu registro. Esa promesa la cumple la
  base de datos, no la pantalla que te pregunta.

**Verlas en el mapa** abre `/maps/notes`, donde cada nota aparece junto a la carpeta en la que está.

## Lugares guardados \{#saved-places}

Un lugar es el nombre que le pones a un recuerdo o a una entrada del calendario. Los lugares aparecen en `/maps` y en la
exportación.

[Cómo funcionan los mapas y los lugares guardados](../features/maps.md) explica cada vista.

## Recordatorios \{#reminders}

En **Ajustes → Recordatorios** eliges qué categorías de recordatorios pueden avisarte. Los de medicamentos y los de citas
están activados ahí desde el principio, y cada medicamento tiene además su propio interruptor, que empieza desactivado. Los
recordatorios para descansar la vista, moverte y revisar la postura están desactivados hasta que eliges sus horarios. No se
crea ningún aviso automático para que registres el día. Consulta [Recordatorios](../features/reminders.md).

## La lista de compras \{#the-shopping-list}

Se crea a partir de las comidas que planeaste para la semana, con lo que añadas a mano, y se puede compartir como texto sin
formato, así que quien haga las compras no necesita una cuenta. Consulta [La lista de compras](../features/shopping-list.md).

## Dónde están las notas \{#where-notes-fit}

El menú de la aplicación coloca **Notas** dentro de **Recuerdos**. Esta guía también las trata aquí porque
pueden guardar los detalles cotidianos de una cita o un lugar. Siguen siendo notas escritas en ambos contextos;
abrirlas desde el menú no las convierte en fotos ni en elementos del álbum de recortes.
