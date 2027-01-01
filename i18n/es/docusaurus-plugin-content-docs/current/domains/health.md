---
title: "Salud: seguimiento, medicamentos y comidas"
description: "Seguimientos, medicamentos, comidas, ejercicio y afecciones: un área alrededor de las personas de tu vida, si la quieres, y no el sentido de LifeWell."
keywords: [salud en lifewell, seguimiento de salud, registro de medicamentos, registro de síntomas, signos vitales]
topics: [domains, health]
sidebar_position: 6
sidebar_label: "Salud"
---

# Salud \{#health}

Un área alrededor de las personas de tu vida, ahí si la quieres. LifeWell reúne a las personas y los momentos de tu vida en un
solo lugar; la salud es una de las cosas que los rodean y que ayudan a que tu vida vaya bien, no el sentido de la aplicación.

## Seguimientos \{#trackers}

`/health/water` y las pantallas relacionadas muestran **un mismo almacén** de datos. Un vaso registrado desde el panel, desde `/health/water` o desde `/tracking` es la misma fila. No existe otra copia que pueda dejar de coincidir.

Cada seguimiento tiene una unidad, una forma de resumir el día y límites razonables. Hay dos comportamientos distintos, a
propósito:

- **Se suman:** agua, pasos, calorías y caminatas. Una segunda entrada el mismo día es otra medición.
- **Vale la última:** peso, presión arterial, sueño y estado de ánimo. Una segunda entrada el mismo día es una corrección.

Esa diferencia la aplica la base de datos, no una pantalla, así que se mantiene llegue como llegue la entrada.

Las pantallas con fecha son agua, pasos, calorías, peso e IMC, presión arterial, glucosa, colesterol, frecuencia cardíaca,
sueño y caminatas. LifeWell no lee podómetros ni otras aplicaciones de salud: aquí solo aparece lo que tú anotas.

**Tu día es tu día.** La fecha de una entrada viene de tu dispositivo, no del reloj de un servidor. Si registras agua a las dos
de la mañana en UTC+5, cuenta para hoy, y tu día no se reinicia a las cinco de la mañana.

## Medicamentos \{#medications}

`/health/medications` guarda lo que tomas: el medicamento, la dosis, el horario y un registro de las dosis que tomaste de
verdad. `/health/child-medication` es la misma lista, filtrada para mostrar a los niños de tu registro. Sus medicamentos se
guardan en su registro, no en el tuyo.

LifeWell no sugiere dosis, no comprueba interacciones y no compara nada de lo que escribes ahí con una base de datos médica.
Un medicamento puede darte un [recordatorio](../features/reminders.md) cuando marcas *Recuérdame este medicamento*; empieza
desactivado.

## Alimentos y comidas \{#food-and-meals}

Entra por `/diet-plan`. Allí encontrarás:

- **Comidas:** qué comiste y cuándo.
- **Comidas que guardas:** lo que comes a menudo, para que repetirlo sea un solo toque. No es un libro de recetas.
- **El planificador de comidas** y **[la lista de compras](../features/shopping-list.md)** que puede llenar.
- **Un horario de comidas**, para quien sigue uno.
- **Porciones** y **Resumen de tus comidas**, donde cada cifra de energía es una estimación. No hay ningún objetivo.

## Ejercicio \{#exercise}

`/exercise` registra sesiones: qué hiciste, cuánto tiempo y con qué intensidad. `/health/stretching`, `/health/yoga` y
`/health/kegel` tienen un temporizador que cuenta los movimientos por ti. `/health/workout-timer`, con el título
**Entrenamientos**, es lo que queda registrado después.

## Afecciones \{#conditions}

Entra por `/health/symptoms`. Una afección es un registro permanente: qué es y desde cuándo. Un episodio tiene fecha y se guarda dentro de ella. Alrededor
están alergias, asma, artritis, migraña, vacunas, resultados de laboratorio y antecedentes médicos.

La separación sirve para releerlo después: una lista de episodios sin una afección a la que pertenezcan no dice casi nada.

## Lo que esta área no hace \{#what-this-area-is-not}

No te puntúa, no te clasifica y no cuenta rachas. Las únicas valoraciones son las tuyas, como qué tan intenso fue un
episodio para ti. Un hueco en el registro es un hueco en el registro: *un registro con huecos sigue siendo un registro*.

## Llevarte tus datos \{#taking-it-out}

Puedes incluir los registros de salud de un intervalo de fechas en [una exportación](../your-data/export.md). JSON y CSV llevan
los campos admitidos de cada tabla, con un máximo de 5000 filas por tabla. El PDF es un resumen más corto para una consulta:
deja fuera algunos campos privados y las tablas con muchas filas.
