---
title: "Donación de sangre: el directorio de donantes"
description: "Directorio público de donantes que muestra el grupo sanguíneo y un área, nunca un teléfono. Cada donante responde a su solicitud y puede retirar sus datos."
keywords: [directorio de donantes de sangre, donación de sangre, solicitud de sangre, donantes de sangre en lifewell]
topics: [features, people]
sidebar_position: 6
sidebar_label: "Donación de sangre"
---

# Donación de sangre \{#blood-donation}

:::warning[Esto no es un servicio de emergencias]
Si alguien está sangrando o necesita una transfusión ahora, llama al número de emergencias de tu zona y acude a un hospital.
Los hospitales tienen sangre analizada; este directorio tiene personas a quienes primero hay que preguntar, que tienen que
desplazarse y pasar antes una evaluación.
:::

## El directorio \{#the-directory}

[`/blood-donors`](https://lifewellapp.com/blood-donors) es público. No hace falta una cuenta para leerlo. Para preguntar a un
donante sí hace falta una.

Una ficha muestra el nombre y la inicial del apellido, el grupo sanguíneo, el área que esa persona eligió, si se le puede
preguntar en este momento y el mes en que donó por última vez, si lo indicó. **No muestra un número de teléfono**, y en eso
consiste todo el diseño: no es una función que falte por añadir.

LifeWell no ha comprobado el grupo sanguíneo de nadie. Cada dato de una ficha lo escribió esa persona, y el hospital que recibe
la sangre siempre vuelve a determinar el grupo y a analizarla.

## Incluirte como donante \{#listing-yourself}

`/profile/blood-donor` crea una ficha. Eliges tu grupo sanguíneo y el área que quieres mostrar: un barrio o una ciudad, nunca
una calle. Puedes añadir el mes en que donaste por última vez; *Prefiero no decirlo* está marcado hasta que elijas uno. No se
le añade nada de tu registro de salud. Lo que verá cualquier persona está encima del botón, y no aparece nada hasta que lo
aceptas.

Puedes cambiar de opinión en cualquier momento:

- **Pausar mi ficha** te mantiene en la lista, con la ficha marcada como en pausa, y nadie puede enviarte solicitudes durante
  tres meses. **Volver a recibir solicitudes** termina la pausa antes.
- **Quitar mi ficha** te quita de la lista de inmediato. Una solicitud que llegó antes sigue ahí y todavía puedes responderla.
  **Volver a la lista** te pone de nuevo en ella.

## Solicitudes \{#requests}

Preguntas a un donante y, a la vez, hasta a nueve más con el mismo grupo en la misma ciudad. Cada persona ve la misma solicitud
y responde por separado: tu nombre y la inicial de tu apellido, el hospital, la fecha y lo que escribiste. No recibe tu número,
ni tu dirección, ni tu apellido, ni nada de tu registro de salud.

El donante recibe un aviso en LifeWell y un solo correo. Siempre puede decir que no, y nunca se le pide un motivo. Quien
preguntó recibe un aviso con la respuesta.

`/dashboard/blood-requests` reúne los dos lados: las personas a quienes preguntaste y las que te preguntaron.

## Entrega de los datos de contacto \{#the-contact-release}

Un donante que acepta elige qué compartir, **con una persona, una sola vez**: su nombre completo, un número de teléfono que
escribe en ese momento, una conversación dentro de LifeWell, unas palabras. Dos personas que ya tienen una conversación siguen
en esa.

De ahí se siguen tres cosas, y las tres son reales:

- **Los datos se pueden retirar.** Si el donante los retira, desaparecen también de la pantalla de quien hizo la solicitud, que
  recibe un aviso. Lo que ya vio, ya lo vio.
- **La solicitud también.** Quien preguntó puede retirarla, incluso después de un sí. El donante recibe un aviso y lo que
  compartió deja de mostrarse.
- **Lo que compartió un donante no está en la exportación, y es a propósito.** Una fila en un archivo descargado ni es una sola
  vez ni se puede retirar, y quien hizo la solicitud ya la vio en la aplicación. Hacerla permanente es una decisión que el
  donante nunca tomó.

Tu propia ficha y las solicitudes que enviaste sí aparecen en [la exportación](../reference/export-format.md).
El número de otra persona, no.

## Qué no hace \{#what-this-is-not}

LifeWell no organiza donaciones, no comprueba si una persona puede donar y no contacta con ningún servicio de sangre. Es un
directorio y una forma de preguntar. Todo lo que viene después ocurre entre dos personas y un hospital.
