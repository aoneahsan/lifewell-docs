---
title: "Recordatorios: interruptores y horas de silencio"
description: "Qué puede enviarte LifeWell, cuándo y en qué dispositivo: tres interruptores generales, horas de silencio y por qué nunca pide alarmas exactas a Android."
keywords: [recordatorios de lifewell, recordatorio de medicación, recordatorio de citas, horas de silencio, notificaciones de android]
topics: [features, everyday]
sidebar_position: 2
sidebar_label: "Recordatorios"
---

# Recordatorios \{#reminders}

**Ajustes → Recordatorios** los reúne todos. La dirección `/profile/reminders` también lleva allí.

## Los tres interruptores generales \{#the-three-master-switches}

| Interruptor | Al empezar | Qué cubre |
|---|---|---|
| Recordatorios de medicamentos | **Activado** | Avisos en la bandeja de entrada por dosis pendientes sin marcar, en este dispositivo |
| Recordatorios de citas | **Activado** | Entradas del calendario con hora y con *Recordármelo* activado, una hora antes: en tu bandeja de entrada y, en Android, como alerta si permites las notificaciones |
| Recordatorios de bienestar | **Desactivado** | Descanso para la vista, Levántate y muévete y Revisa tu postura, en los días y las horas que elijas en sus páginas |

Los dos primeros empiezan activados porque dependen de un medicamento o un evento que elegiste registrar. Las pausas de
bienestar son interrupciones opcionales y empiezan desactivadas. Activar un interruptor no crea un evento ni un recordatorio
diario.

Estos son interruptores generales, y cada cosa tiene además el suyo:

- **Un medicamento** tiene *Recuérdame este medicamento*, que empieza desactivado.
- **Una entrada del calendario** tiene *Recordármelo*, que empieza activado y cuenta en cuanto la entrada tiene hora.
- **Un aviso de escritorio** se activa en su propia página. Solo llega a tu teléfono mientras **Recordatorios de bienestar**
  también está activado.

Las dosis y las citas llegan a la bandeja de entrada cuando abres LifeWell o vuelves a la aplicación, no mientras está cerrada.
Los dos primeros interruptores deciden si este dispositivo pregunta por ellas. No quitan lo que ya está en la bandeja de
entrada.

## Horas de silencio \{#quiet-hours}

**Mantener el silencio por la noche** está desactivado hasta que lo actives, y para empezar va de las 22:00 a las 07:00. Una
notificación del dispositivo que caiga dentro de esas horas espera hasta que terminen. Los avisos de dosis pendientes están en
la bandeja de entrada de LifeWell, así que las horas de silencio no los retienen.

Las horas de silencio se guardan **en el dispositivo**, no en tu cuenta, y el panel lo dice donde puedes leerlo. Es el lugar
correcto, no solo el más cómodo: la misma persona puede querer las notificaciones en el teléfono que lleva en el bolsillo y no
en la tableta de la cocina.

## En Android \{#on-android}

Si permites las notificaciones del dispositivo, el propio Android puede entregar los recordatorios compatibles de eventos y de
bienestar, también con LifeWell cerrado. Los avisos de dosis pendientes aparecen en la bandeja de entrada de LifeWell cuando
hay una dosis pendiente sin marcar; no envían ninguna notificación al teléfono ni ningún correo. El seguimiento del agua no
programa recordatorios para beber.

**Vibración de los recordatorios** es una vibración breve cuando llega un recordatorio. Android tiene su propio ajuste de
vibración para LifeWell, y un recordatorio no vibra si cualquiera de los dos está desactivado.

:::note[LifeWell nunca pide el permiso de alarmas exactas]
Android reserva las alarmas exactas para los despertadores y los calendarios. El complemento de notificaciones declara ese
permiso de forma predeterminada; LifeWell lo quita de la compilación y programa cada recordatorio como una alarma inexacta. Por eso un
recordatorio puede llegar unos minutos tarde. La alternativa era pedir un permiso que Google no concede a una aplicación de este
tipo, y eso habría terminado en un rechazo en la revisión, no en un recordatorio más puntual.
:::

## Notificaciones push \{#push-notifications}

Una notificación push y un recordatorio son cosas distintas, y vale la pena no confundirlas:

- **Un recordatorio del dispositivo** viene de una entrada del calendario o de un aviso de escritorio. Puede llegar con la
  aplicación cerrada.
- **Una notificación push** es un anuncio que el equipo de LifeWell envía por OneSignal. LifeWell no envía automáticamente
  mensajes push por lo que ocurre en tu cuenta.

Las notificaciones push son **solo de recepción**: LifeWell suscribe tu dispositivo y te lleva al lugar correcto cuando tocas
una. Se activan en cada dispositivo, nunca automáticamente.

El permiso por sí solo no significa que el dispositivo esté suscrito. **Notificaciones push en este dispositivo** dice cuál de
las dos cosas tienes; en la web, un dispositivo solo puede suscribirse en `lifewellapp.com`. El equipo decide cuándo se envía un
anuncio, así que activar las notificaciones push no promete que llegue un mensaje con regularidad.

## Qué muestra un recordatorio \{#what-a-reminder-shows}

El aviso de una dosis pendiente se queda en la bandeja de entrada de LifeWell. En Android, un recordatorio de evento compatible
puede mostrar su título en la pantalla bloqueada, donde podría leerlo quien esté al lado. Los ajustes de notificaciones de tu
teléfono pueden ocultar el contenido hasta que lo desbloquees; ese control es de Android, no de LifeWell.

## Tus notificaciones \{#your-notifications}

**Notificaciones**, debajo de Hoy en el menú, es donde LifeWell te habla dentro de la aplicación. Esto es lo que llega allí:

| Tipo | Qué te dice |
|---|---|
| Recordatorios | Una dosis pendiente, una cita una hora antes |
| Familia y trabajo | Lo que alguien compartió contigo, una solicitud de conexión y su respuesta, una invitación tuya que termina en tres días, una plaza del plan Family |
| Logros | Una insignia que obtuviste, una sola vez |
| Comunidad | Respuestas a tu pregunta, en los grupos donde lo activaste |
| Sistema | Un inicio de sesión en un dispositivo que tu cuenta no había usado, una exportación o una grabación que está lista, lo que decidió un moderador, una consulta o una solicitud de sangre y su respuesta, un mes de plan que ganaste |
| Resumen del domingo | Los siete días que terminaron el sábado, si lo activas |

Las notificaciones leídas se borran después de treinta días. Borrar una nunca elimina nada de tu registro: el medicamento, la
cita y la foto siguen donde estaban.

**Mostrar un resumen semanal el domingo**, en **Ajustes → Preferencias**, está desactivado hasta que lo actives. Muestra cada
cosa que registraste y en cuántos de los siete días que terminaron el sábado, y después lo que tienes en el calendario para la
próxima semana. Te espera desde las 06:00 del domingo como una tarjeta al principio de Hoy y una línea en tus notificaciones.
No lleva ninguna puntuación, ninguna racha ni ninguna comparación; nunca se envía por correo y no hace vibrar tu teléfono.
