---
title: Comunidad y conversaciones
description: "Grupos con publicaciones y respuestas, mensajes entre cuentas conectadas, bloqueo y una moderación que nunca le dice al autor quién lo reportó."
keywords: [comunidad de lifewell, foro de salud, grupos de la comunidad, mensajes, bloqueo, moderación]
topics: [features, people]
sidebar_position: 4
---

# Comunidad y conversaciones \{#community-and-chats}

## Comunidad \{#community}

`/community` es un conjunto de grupos, cada uno con publicaciones y respuestas: Sueño, Madres y padres primerizos, Vivir con
diabetes, Cuidar a mamá o papá, y Ayuno y medicamentos. Los grupos son un catálogo compartido, no algo que creas tú: la lista
es la misma para todas las cuentas. En **Todos los grupos** te unes a ellos y sales de ellos, y lo que escribiste en un grupo se
queda allí cuando sales.

Una publicación es pública para todos los demás miembros de LifeWell: cualquier persona con una cuenta puede unirse a un grupo y
leerla. Nada de tu propio registro se le añade automáticamente: publicar en un grupo sobre el sueño no publica tu registro de
sueño.

- **Publicar sin mi nombre** muestra *Sin nombre* en lugar de tu nombre. Los moderadores aún pueden ver que la escribiste tú.
- **Un borrador** se guarda en tu dispositivo hasta que publiques.
- **Buscar** solo mira en los grupos a los que te uniste.
- **Eliminar** está en tus propias publicaciones y en tus propias respuestas. Es para siempre, y las respuestas que hay debajo
  se van también. Una publicación no se puede cambiar, porque otras personas respondieron a lo que dice.

Las respuestas vienen de otras personas que viven con lo mismo, no de profesionales de la salud, y ninguna es consejo médico. Si
estás en crisis, llama al número de emergencias de tu zona en vez de acudir a un foro.

## Conversaciones \{#chats}

`/chats` son los mensajes entre dos cuentas conectadas; no hay conversaciones de grupo. `/chats/new` empieza una con alguien que
está entre tus personas y [tiene una conexión contigo](../domains/people.md#connections-and-groups); si ya tienen una
conversación, abre esa. Cada conversación tiene su propia dirección, así que puedes guardarla en los marcadores. Se abre en el
mensaje más reciente, y los anteriores se cargan a medida que subes.

Una [consulta con un profesional](./professionals.md) es el mismo mecanismo con otro tipo de conversación: la solicitud y su
respuesta están arriba, y el resto funciona como cualquier otra conversación.

Un mensaje que enviaste dice *Enviado*, y *Leído* cuando la otra persona lo ve; bajo el más reciente que leyó se indica cuándo.
Las **Confirmaciones de lectura**, en *Sobre esta conversación*, están activadas desde el principio y funcionan en ambos
sentidos: si una de las dos personas las desactiva, ninguna sabe cuándo leyó la otra un mensaje, y la conversación dice quién las
desactivó. Nunca dice *Entregado*, porque ningún teléfono se lo comunica a LifeWell.

**Eliminar mensajes**, debajo de la conversación, quita de tu lado los que marques. La otra persona conserva su copia. **Salir
de esta conversación**, en *Sobre esta conversación*, la quita entera de tu lado y hace que no lleguen mensajes nuevos, y la otra
persona conserva su copia de todo lo que ya se envió. Los mensajes no están cifrados de extremo a extremo; usa los controles
teniendo en cuenta ese límite.

### Compartir una cita en una conversación \{#sharing-an-appointment-in-a-chat}

Cada conversación tiene un control, **Compartir algo de mi registro**. Abre una hoja con tus próximas citas, cada una con
**Compartir**:

- **Envía un enlace, no una copia.** La otra persona ve el título y la hora de la cita, pero ningún otro dato de tu registro.
- **Incluye tu mensaje.** Lo que hayas escrito en el cuadro de mensaje se envía junto al enlace.
- **Si eliminas la cita, el enlace deja de funcionar.** La tarjeta ya no la muestra.

En la tarjeta tú lees *“Enlace a la cita, no una copia de tu registro”*, y la persona que la recibe, *“Enlace a su cita, no una
copia de su registro”*. Si no tienes ninguna cita próxima, la hoja lo dice y ofrece *Añadir una en tu calendario*.

Una conversación no lleva archivos, así que no hay clip. El encabezado nombra a la persona y dice qué puede ver cada una de las
dos, y nunca supone los pronombres de nadie.

## Bloquear a alguien \{#blocking}

Bloqueas a alguien al reportar una publicación suya: marca **Ocultar también las publicaciones de esta persona**. Sus
publicaciones, sus respuestas y sus mensajes dejan de llegarte de inmediato, decida lo que decida el moderador. El bloqueo lo
aplica el servidor, no una pantalla que deja de mostrarlos. En una publicación escrita sin nombre no hay a quién ocultar.

**Personas que bloqueaste**, en **Ajustes → Compartir**, las muestra con el día en que lo hiciste, y **Desbloquear** termina el
bloqueo. No se les avisa de ninguna de las dos cosas.

A quién elegiste no ver es decisión tuya y parte de tu registro. Está en [la exportación](../reference/export-format.md) como
**Personas que bloqueaste**, y es una de las pocas cosas de ese archivo de las que alguien podría querer de verdad una copia si
alguna vez se fuera.

## Reportar \{#reporting}

Se puede reportar cualquier publicación o respuesta, por uno de seis motivos. *Alguien corre peligro ahora* se lee primero, en
menos de una hora; elígelo si tienes dudas.

:::note[Un reporte es de solo escritura, también para quien lo envió]
Ningún miembro puede volver a leer un reporte: ni quien escribió la publicación ni quien lo envió. A quien escribió la
publicación reportada nunca se le dice quién la reportó, y los reportes faltan en la exportación a propósito, por la misma razón:
una cola de moderación que se filtra por una descarga de datos es la misma filtración con un paso más.
:::

Un moderador puede leer la cola; solo un administrador puede responderla. Son dos permisos distintos a propósito: añadir
un rol y darle en el mismo cambio el poder de ocultar publicaciones es la forma en que un rol que nadie revisó acaba decidiendo
qué pueden decir otras personas.

Un reporte confirmado oculta la publicación. Una decisión lleva siempre un motivo por escrito, porque una decisión que nadie
puede explicar es una que nadie se atreve a deshacer. Ambas partes se enteran por sus notificaciones: quien la reportó, de que un
moderador le dio la razón, o de que la publicación sigue visible y por qué; quien escribió lo que se ocultó, con las palabras que
el administrador le escribió. Ninguna de las dos sabe quién es la otra.

## Datos incluidos en la exportación \{#what-is-in-the-export}

Tus publicaciones en la comunidad y tus respuestas, los grupos a los que te uniste, las personas que bloqueaste, tus
conversaciones con tus propios ajustes en cada una, y los mensajes que enviaste **tú**.

Las palabras de la otra persona son parte de su propio registro, y no están en tu archivo.
