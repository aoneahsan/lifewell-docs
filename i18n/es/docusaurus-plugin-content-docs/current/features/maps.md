---
title: "Mapas y lugares: la vista Conexiones"
description: "La vista Conexiones une recuerdos, notas, personas, eventos y los lugares que nombraste. El historial de ubicaciones es aparte y solo si lo activas."
keywords: [mapas de lifewell, mapa de recuerdos, lugares guardados, historial de ubicaciones, registro de lugares]
topics: [features, people, memories]
sidebar_position: 10
sidebar_label: "Mapas y lugares"
---

# Mapas y lugares \{#maps-and-places}

En el menú, `/maps` se llama **Lugares**, y la página misma lleva el título **Conexiones**. Muestra cómo se relacionan las cosas
que ya registraste, con una capa Lugares para los nombres que añadiste a recuerdos o eventos. Lee los registros originales, sin
hacer una segunda copia ni deducir coordenadas geográficas. Una línea discontinua es una conexión que no has confirmado.

## Las vistas de Conexiones \{#the-connection-views}

| Dirección | Qué abre |
|---|---|
| `/maps` | La vista Conexiones, con capas para todo, personas, lugares e historial de ubicaciones |
| `/maps/memories` | La misma vista, a partir de tus recuerdos |
| `/maps/notes` | La misma vista, a partir de tus notas |
| `/maps/events` | La misma vista, a partir de tus citas |
| `/maps/chats` | La misma vista, a partir de tus conversaciones |
| `/maps/people` | Un diagrama de las personas y sus relaciones |

`/maps/full` da más espacio al diagrama de personas porque quita la página que lo rodea. Un registro grande muestra primero su
parte más cercana, y al abrir cualquier hilo sigues avanzando por él.

## Lugares guardados \{#saved-places}

Aquí un lugar es el nombre que escribiste, no una posición que LifeWell recogió. La capa Lugares muestra los recuerdos y las
entradas del calendario que tienen un nombre de lugar. Cada nombre se queda con su recuerdo o con su entrada del calendario, y va
con ella a [la exportación](../reference/export-format.md).

## Historial de ubicaciones \{#location-history}

Registrar dónde estás es una función aparte, **desactivada de forma predeterminada**, y sigue desactivada hasta que la actives en
`/people/location-tracking`. Registra en la aplicación de LifeWell para Android, desde la versión 3.32.0. Android pide primero la
ubicación aproximada. Para seguir registrando después de cerrar LifeWell, eliges el acceso en segundo plano en los Ajustes de
Android. Puedes rechazar cualquiera de los dos permisos y seguir usando el resto de LifeWell.

Los puntos se guardan con una precisión de unos 100 metros y durante 90 días. Se quedan en ese dispositivo salvo que también
actives *Guardar también una copia en mi cuenta, además de en este dispositivo*; esa copia la tiene Supabase, el proveedor de
alojamiento de LifeWell. `/people/location-history` muestra los puntos en una lista, `/people/journeys` los muestra como los días
en que te moviste, y **Eliminar todo el historial de ubicaciones** lo elimina todo en una sola acción, sin desactivar el registro.

:::note[La ubicación nunca se comparte con otra cuenta]
Un enlace puede llevar un seguimiento, tus medicamentos o un árbol, y nada más, y un nivel para una persona conectada llega a
[29 partes de tu registro](../domains/sharing.md#a-level-for-a-connected-person) que no la incluyen. No existe un permiso para
compartir la ubicación, y eso es un hecho de la base de datos, no una pantalla que decide no ofrecerlo.
:::

## Qué lleva la exportación \{#what-the-export-carries}

Las posiciones que guarda tu cuenta están en JSON y CSV como *Lugares guardados*, con tus ajustes de ubicación al lado. El PDF
cuenta las posiciones en lugar de imprimir una lista de coordenadas. Los puntos que solo están en tu teléfono no están en ninguna
exportación.
