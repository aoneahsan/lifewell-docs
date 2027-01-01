---
title: "El modelo de datos de un registro de LifeWell"
description: "Cómo guarda LifeWell una vida en Postgres: una tabla por idea, un solo almacén detrás de todos los seguimientos y las tres decisiones que lo sostienen."
keywords: [modelo de datos de lifewell, esquema postgres, mediciones, datos de seguimiento, diseño de base de datos]
topics: [concepts, architecture]
sidebar_position: 2
sidebar_label: "El modelo de datos"
---

# El modelo de datos \{#the-data-model}

Postgres. Una tabla por idea, no una por pantalla.

## Un almacén común para todos los seguimientos \{#one-store-behind-every-tracker}

`/tracking`, `/health/water` y la acción rápida del panel son **tres vistas de un mismo almacén**, no tres almacenes.

| Objeto | Qué representa |
|---|---|
| `metric_definitions` | El catálogo de lo que es un seguimiento: unidad, cómo se resume un día, límites razonables, qué gráfica, qué área, un objetivo inicial. Una fila sin propietario es un seguimiento del sistema; una fila puede pertenecer a una persona, pero ninguna pantalla crea una así |
| `metric_entries` | Todas las mediciones de todas las áreas; la serie temporal |
| `user_metric_settings` | Tus objetivos, visibilidad y orden por seguimiento. Si no hay fila, rigen los valores iniciales |
| `metric_daily` | Una vista con una fila por persona, seguimiento y día, resumida según la regla propia de ese seguimiento |

La aplicación 2.x guardaba la misma cifra en varios sitios y permitía que dejaran de coincidir. Corregirlo fue el cambio más valioso de la reconstrucción.

## Tres decisiones que conviene conocer primero \{#three-decisions-worth-knowing-before-you-read-anything-else}

### Resumir un día cambia el significado de los datos \{#how-a-day-collapses-is-not-cosmetic}

Un seguimiento **suma** (agua, pasos, calorías, caminatas) o se queda con **el último** valor (peso, presión arterial, sueño, estado
de ánimo).

Ese campo determina cómo se calcula el día y si una segunda entrada del mismo día representa una nueva medición o una corrección. Un índice de la base de datos aplica la regla, sin depender de un servicio que pudiera omitirse.

### La fecha viene de tu dispositivo \{#the-date-comes-from-your-device}

El *hoy* de un seguimiento diario es el **hoy de la persona**. Si alguien en UTC+5 registra agua a las dos de la mañana, corresponde al día actual. Una fecha sacada del reloj del servidor la pondría en el día anterior, y su día parecería reiniciarse a las cinco de la mañana.

Solo el dispositivo conoce la diferencia horaria; por eso el cliente indica el día, sin un valor predeterminado.

### Cada entrada conserva su unidad \{#the-unit-is-stored-on-every-entry}

Cambiar de métricas a imperiales no debe reinterpretar en silencio doce años de registros. Cada número se guarda en una sola unidad
canónica, con esa unidad al lado, y la conversión ocurre al leerlo.

## El resto del modelo \{#everything-else}

Alrededor de ese núcleo están las tablas de cada área: afecciones y episodios, medicamentos y dosis, comidas y comidas guardadas,
días del ciclo, niños y sus registros, personas y los vínculos entre ellas, fotos y recuerdos, notas y carpetas, eventos del
calendario y sus listas, conversaciones y mensajes, publicaciones de la comunidad, fichas de profesionales, fichas de donantes de
sangre y las filas de la propia cuenta.

La lista completa, con lo que contiene cada una y cómo se exporta, está en
[Formato de los archivos de exportación](../reference/export-format.md). Esa página se comprueba contra el mismo catálogo que lee la
exportación.

## Filas permanentes y filas con fecha \{#standing-rows-and-dated-rows}

Cada tabla pertenece a una de estas dos clases, una distinción presente en todo el producto:

- Una fila **con fecha** pertenece a un día: una medición, una dosis, una comida, una cita.
- Una fila **permanente** es lo que da sentido a las filas con fecha: un medicamento, una afección, una comida guardada, un objetivo.

Los filtros de fecha se aplican a la primera clase y nunca a la segunda. Una lista de dosis sin sus medicamentos no sería una exportación más pequeña, sino una exportación incompleta.

## Lo que deliberadamente no forma parte del modelo \{#what-is-deliberately-not-modelled}

- **Sin puntuaciones de salud, sin rachas, sin clasificaciones y sin niveles.** Los registros del día a día y de salud son
  observaciones, no una medida de tu valía. El [programa de invitaciones](../features/referrals.md) separado puede conceder puntos e insignias por invitaciones confirmadas; esos premios no puntúan tu salud ni tu actividad diaria.
- **No hay columna de correo electrónico.** El proveedor de identidad gestiona tu dirección; otra copia tendría dos fuentes y podría quedar desactualizada al primer cambio.
- **No hay permiso para compartir ubicaciones.** El tipo que define qué puede llevar un enlace tiene tres opciones: seguimientos, medicamentos y árboles. La ubicación no es una de ellas.
