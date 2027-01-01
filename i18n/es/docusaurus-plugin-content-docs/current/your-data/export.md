---
title: "Exportar una copia de tu registro de LifeWell"
description: "Exporta un intervalo de fechas de tu registro de LifeWell como JSON o un ZIP de CSV, o crea un resumen en PDF. Límite: 5000 filas por tabla y archivo."
keywords: [exportar datos de lifewell, exportar datos de salud, descargar mis datos, exportación json csv pdf]
topics: [your-data, export]
sidebar_position: 1
sidebar_label: "Exportar una copia"
---

# Exportar una copia \{#export-everything}

Abre `/health/export`, o elige **Exportar una copia** casi al final del menú.

Un registro que no puedes volver a leer no es un registro. Esta es la página que hace que sí lo sea. Puedes hacer una copia cuando
quieras, en cualquier plan y tantas veces como necesites.

## Los tres formatos \{#the-three-formats}

| Formato | Archivo | Alcance | Ideal para |
|---|---|---|---|
| **JSON** | `lifewell-export-<date>.json` | Intervalo de fechas elegido; 5000 filas por tabla | El mayor detalle, y otro programa |
| **CSV** | `lifewell-export-<date>.zip` | Intervalo de fechas elegido; 5000 filas por tabla | Una hoja de cálculo |
| **PDF** | `lifewell-export-<date>.pdf` | Un resumen legible, no todo | Una consulta |

El PDF deja cosas fuera a propósito, entre ellas tu diario. JSON y CSV dejan fuera las filas con fecha anterior o posterior al
intervalo que elegiste, las filas que superan el límite de una tabla y los propios archivos de foto y video. Tabla por tabla, está en
[Formato de los archivos de exportación](../reference/export-format.md).

## El archivo se crea en tu dispositivo \{#an-immediate-file-is-built-on-your-device}

**Descargar tu registro** lee tu registro en la página que tienes abierta y crea el archivo allí. De ese archivo no queda ninguna copia de nuestro lado.

Quédate en la página mientras trabaja: salir cancela el proceso. Una copia programada se hace de otra manera, que se describe más
abajo.

## Elegir un intervalo de fechas \{#choosing-a-date-range}

Todos los registros, este año, los últimos 12 meses o entre dos fechas que elijas.

Unas filas pertenecen a un día, y otras son lo que les da sentido.

- **Las filas con fecha** (una medición, una comida, una dosis, un evento del calendario) respetan el intervalo que elijas.
- **Las filas permanentes** (un medicamento, una afección, una comida guardada, el objetivo de un seguimiento) se incluyen siempre,
  también las que se crearon antes del intervalo.

Dejar fuera las filas permanentes daría una exportación de dosis sin medicamentos, y eso se lee como una pérdida de datos.

## Límite de filas \{#the-row-ceiling}

Cada tabla exporta como máximo **5000 filas**. Si una tabla llega a ese límite, el archivo JSON la nombra en su propio encabezado, y no
descubres un año después que estaba incompleta. En el archivo CSV, una tabla con 5000 filas es una que llegó al límite. Para un
registro muy largo, exporta un año a la vez.

## Exportaciones programadas \{#scheduled-exports}

En Pro y Family, **Enviarme un enlace a una copia cada semana** crea una sin que hagas nada. Tú eliges cada cuánto: los domingos por la noche, los miércoles
por la noche, el primer día del mes o cada tres meses. Siempre es JSON y siempre lo contiene todo, sea cual sea el intervalo que
elegiste la última vez en la página.

LifeWell crea este archivo de su lado, lo conserva durante siete días y te envía un enlace por correo. El enlace abre LifeWell, no
el archivo, y solo tú, con la sesión iniciada en esta cuenta, puedes descargar la copia desde allí. Usa la propia página si necesitas una
copia hoy.

**Exportaciones anteriores**, en la misma página, tiene una línea para cada copia: su formato, su día y cuántos registros contenía.
Mientras el archivo de una copia programada sigue ahí, **Guardarlo de nuevo** lo descarga; en cualquier otra línea, **Crear de nuevo**
hace un archivo nuevo con los mismos ajustes. **Líneas que conservar** decide cuántas copias programadas recuerda la lista.

## Tareas en curso \{#jobs}

`/jobs`, junto a *Exportar una copia* casi al final del menú, muestra tus exportaciones y las grabaciones que Speak está leyendo, cada una
con una sola acción: *Abrir* o *Intentar de nuevo*. Una grabación dice **En curso** hasta que se lee, y después **Lista** o **No
terminó**. Una exportación aparece cuando su archivo está hecho.

Cuando una exportación está lista, llega una notificación, y su **Abrir** lleva a la página de exportación. Si una copia programada falla,
no se envía ninguna notificación; Tareas en curso la muestra como *No terminó*. Si falla una exportación que haces tú, lo ves en la misma página, y el archivo incompleto se descarta.

## Si lo que quieres es eliminar \{#deleting-instead}

En **Ajustes → Tus datos**, exportar y eliminar están en la misma pantalla, en ese orden y a propósito. Consulta
[Eliminar tu registro](./delete.md).
