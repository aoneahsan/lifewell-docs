---
title: "Las siete áreas de un registro de LifeWell"
description: "Siete áreas a tu alrededor: primero las personas, luego recuerdos, día a día y compartir, con salud, mente y etapas de la vida. Seis se pueden desactivar."
keywords: [áreas de lifewell, áreas de la vida, desactivar un área, navegación de lifewell, compartir en lifewell]
topics: [concepts, domains]
sidebar_position: 1
sidebar_label: "Las siete áreas"
---

# Las siete áreas \{#the-seven-areas}

Seis aplicaciones conocían cada una una parte de ti. Ninguna te conocía.

LifeWell tiene siete áreas, con **Tú** en el centro. Tú es la cuenta: tu perfil, tu plan y tus ajustes. No es una de las
siete, porque no es algo que puedas desactivar.

Las personas van primero: añades a quienes te importan y conservas lo que sabes de esas personas y los momentos que comparten.
Con ellas van los recuerdos, el día a día y compartir. Salud, mente y etapas de la vida están alrededor, para ayudar a que tu
vida vaya bien. La salud es una de las áreas. No es el sentido de la aplicación.

| Área | Grupo del menú | Contenido |
|---|---|---|
| [Personas](./people.md) | Familia y trabajo | Personas, árboles, lugares, mensajes, comunidad, profesionales y donantes de sangre |
| [Recuerdos](./memories.md) | Recuerdos | Fotos, recuerdos y notas |
| [Día a día](./everyday.md) | Día a día | Calendario y citas |
| [Compartir](./sharing.md) | Compartir | Lo que permitiste leer a otras personas: los enlaces, compartir con alguien cercano y las respuestas que llegan |
| [Salud](./health.md) | Salud | Seguimientos, medicamentos, alimentos y comidas, ejercicio y afecciones |
| [Mente](./mind.md) | Mente | Diario, respiración, sueño y bienestar en el escritorio |
| [Etapas de la vida](./stages.md) | Etapas de la vida | Ciclo, bebé y crecimiento |

## Por qué las direcciones no coinciden con las áreas \{#why-the-addresses-do-not-match-the-areas}

`/health/mood-journal` pertenece a **Mente**. `/health/menopause` está en **Etapas de la vida**. `/people/share-links` corresponde a **Compartir**. El prefijo no refleja el área actual y se conserva deliberadamente.

Los buscadores indexaron esas direcciones con la aplicación 2.x, y una dirección indexada es una promesa a quien la enlazó. La
reconstrucción cambia el código, no las direcciones. La lista completa está en
[Direcciones que se conservan](../reference/addresses.md).

Un área es una idea del producto. Un prefijo es un hecho del pasado. Nunca leas uno como si fuera el otro.

## Desactivar un área \{#switching-an-area-off}

`/settings?tab=domains` muestra seis interruptores, uno por cada área que lo tiene. Compartir también aparece allí, como una
fila sin interruptor: lo que permitiste leer a otras personas debe seguir visible para ti. Consulta [Compartir](./sharing.md#why-it-has-no-switch).

**Desactivar significa dejar en silencio, y las tres partes de eso son reales:**

- El menú deja de mostrar el área.
- Se conserva todo lo que registraste: no se elimina nada, ni ahora ni después.
- Cualquiera de sus páginas se abre si vas directamente a ella, con una línea arriba que dice por qué no está en el menú.

Desactivar un área no detiene un recordatorio que ya configuraste ni quita nada de una exportación.

En ese panel no hay botón Guardar. Un interruptor que necesita un Guardar miente sobre lo que hizo, así que cada cambio se
escribe de inmediato y el propio interruptor es la confirmación. Si el cambio no se guarda, el interruptor vuelve a su
posición anterior y lo dice.

## Ocultar un área no equivale a eliminarla \{#hiding-an-area-is-not-deleting-it}

Son dos cosas distintas, separadas a propósito:

| Acción | Lugar | Resultado |
|---|---|---|
| Desactivar un área | `/settings` → Áreas | Deja de aparecer en el menú. Se conservan todas sus filas |
| [Eliminar un área](../your-data/delete.md#delete-one-area) | `/settings` → Tus datos | Se eliminan todas sus filas en una transacción y la aplicación indica cuántas |

Quien quisiera lo primero y obtuviera lo segundo no tendría vuelta atrás. Por eso la segunda acción te pide escribir una
confirmación.

## Qué determina las pantallas visibles \{#what-decides-which-screens-appear}

Dos respuestas:

1. **Qué áreas tienes activadas:** los seis interruptores de arriba.
2. **Quién eres:** un campo del perfil que decide si aparecen seis pantallas de etapas de la vida. Consulta
   [El primer uso](../getting-started/first-run.md#the-one-answer-that-changes-what-you-see).

Quien se encuentra con las dos lee la misma frase en ambos lugares, y es a propósito.

Una preferencia hace lo mismo con una sola página: desactiva **Mostrar logros** en Ajustes → Preferencias y *Logros* sale del
menú. Mientras esté desactivada, tampoco se anuncia ninguna insignia en tus notificaciones.
