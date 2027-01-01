---
title: "LifeWell en Android: qué esperar"
description: "LifeWell en Android: la misma aplicación y el mismo registro que en la web, desde Google Play. Android 9 o posterior, permisos y recordatorios locales."
keywords: [lifewell android, permisos de android, permiso de contactos, minsdk 28, capacitor android, play store]
topics: [platforms, android]
sidebar_position: 2
sidebar_label: "Android"
---

# Android \{#android}

La misma aplicación que en la web, dentro de Capacitor. La misma cuenta y el mismo registro.

| | |
|---|---|
| Identificador de aplicación | `com.aoneahsan.lifewell`, permanente |
| Versión mínima | **Android 9 (API 28)** |
| Versión actual | **3.32.0**; consulta en Google Play cuál está disponible para tu dispositivo |
| Distribución | [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.lifewell) |

:::note[La versión mínima es Android 9]
El SDK mínimo de la compilación es el 28, es decir, Android 9. Un dispositivo anterior no puede instalar la aplicación, y Play oculta la
ficha en lugar de explicar por qué.
:::

## Permisos \{#permissions}

La aplicación explica sus permisos declarados en [`/permissions`](https://lifewellapp.com/permissions).

| Permiso | Motivo |
|---|---|
| Cámara | Tomar una foto o escanear un documento directamente en tus recuerdos, y fotografiar una receta o un resultado de laboratorio directamente en tu registro. Se pide la primera vez que pulsas *Tomar una foto*; si dices que no, aún puedes elegir una foto de tu dispositivo |
| Micrófono | Lo que dices en Cuéntalo, mientras grabas y solo entonces. Se pide la primera vez que empiezas a grabar; si dices que no, puedes escribirlo |
| Ubicación (profesionales) | Tu posición mientras está abierta la página de profesionales, para ordenar por distancia. Se pide cuando pulsas *Usar mi ubicación*, y nunca se guarda |
| Ubicación en segundo plano | Solo después de que actives [el registro](#location-recording). Android pide primero la ubicación aproximada y después permiso para seguir registrando mientras LifeWell está cerrado |
| Servicio de registro de ubicación, y su tipo | Mantiene visible una notificación de Android mientras se registra la ubicación, e indica a Android que el servicio lee posiciones aproximadas. Se instala con la aplicación, sin una solicitud propia |
| Contactos (lectura) | El único contacto que eliges al pulsar **Contactos** junto a un número de teléfono: su nombre y sus números, para que el número que elijas pase al campo. Se pide al pulsar Contactos, nunca al abrir la aplicación |
| Contactos (modificación) | Para nada. Android concede la lectura y la modificación de los contactos como un solo permiso; LifeWell solo lee, y nunca añade, cambia ni elimina un contacto |
| Notificaciones | Para mostrar los recordatorios de citas y de bienestar que activaste |
| Recepción de notificaciones | Para recibir un anuncio del equipo mediante OneSignal; el servicio de entrega de Google lo lleva a tu dispositivo |
| Contador en el icono de la aplicación | Para mostrar cuántas notificaciones esperan, en teléfonos cuya pantalla de inicio lo permita |
| Internet | Para sincronizar tu registro |
| Estado de la red | Para saber si puede, y decirlo en lugar de fallar en silencio |
| Ejecutarse al iniciar el teléfono | Para que sigan programados, después de un reinicio, los recordatorios y la limpieza a los 90 días de los puntos de ubicación guardados en el dispositivo. No inicia el registro de ubicación |
| Activar el teléfono para un recordatorio | Para que un recordatorio pueda mostrarse mientras el teléfono está inactivo |
| Compras en Google Play | Para que puedas suscribirte a un plan de pago desde Google Play, si lo eliges |
| Identificador de publicidad | Declarado, pero no se usa; se explica más abajo |

### Registro de ubicación \{#location-recording}

`/people/location-tracking` está **desactivado hasta que lo actives**, y registra desde la versión 3.32.0. Los puntos se quedan en este
dispositivo, salvo que también guardes una copia en tu cuenta. Puedes ver el historial y eliminarlo cuando quieras, con el registro
activado o desactivado. Más en [Historial de ubicaciones](../features/maps.md#location-history).

### Lo que nunca pide \{#what-it-never-asks-for}

- SMS, registros de llamadas y estado del teléfono.
- Acceso amplio a tus fotos, videos o archivos.
- Servicios de accesibilidad y otras API de altos privilegios.
- Alarmas exactas, como explica el apartado siguiente.
- Tu huella o tu rostro. El **bloqueo de la aplicación** es un código de cuatro a seis números que se guarda en este dispositivo.

Si dices que no a los contactos, escribes tú el número: todos los campos de teléfono funcionan de las dos maneras. Tu agenda nunca se
sube, nunca se recorre y nunca se guarda.

### Dos que se eliminan a propósito \{#two-that-are-actively-removed}

La biblioteca de notificaciones declara `SCHEDULE_EXACT_ALARM` y `USE_EXACT_ALARM` en su manifiesto. LifeWell **elimina ambos** de la compilación.

Android reserva las alarmas exactas para los despertadores y los calendarios. Conservarlas obligaría a pedir un permiso que Google no
concede a una aplicación de este tipo, y en Android 12 y posteriores intentar programar una sin él abre la pantalla de ajustes del
sistema *Alarmas y recordatorios* en lugar de programar nada. Por eso todos los recordatorios se programan sin hora exacta y pueden
llegar unos minutos tarde.

### Identificador de publicidad \{#the-advertising-id}

Está declarado, pero no se usa. Android devuelve un identificador vacío salvo que la aplicación lo pida al instalarse; por eso se declara
ahora y no llega sin aviso en una actualización posterior, y nada en esta versión lo lee. **No hay ninguna red publicitaria en la
aplicación** ni código publicitario de terceros.

## Qué añade la versión para Android \{#what-the-android-build-adds}

- **Recordatorios locales** para las entradas del calendario y las pausas del escritorio, que entrega el propio Android, así que llegan
  con la aplicación cerrada. Consulta [Recordatorios](../features/reminders.md).
- **Inicio de sesión nativo**, con la sesión guardada en el almacén de claves del sistema en lugar del almacenamiento web.
- **Registro de ubicación**, como se describe arriba, y el botón **Contactos** junto a un número de teléfono.
- **La hoja de compartir de tu propio teléfono**, para una [lista de compras](../features/shopping-list.md).
- **Se abre sin conexión** y muestra el mensaje de que no la hay, algo que una pestaña cerrada del navegador no puede hacer. Consulta
  [Sin conexión y sincronización](../concepts/offline-and-sync.md).

## Notificaciones push y Google Play Billing \{#push-and-play-billing}

### Notificaciones push \{#push-notifications}

Si activas las notificaciones push y la suscripción del dispositivo queda activa, LifeWell puede recibir un anuncio del equipo mediante
OneSignal. La aplicación no envía automáticamente mensajes push por lo que ocurre en tu cuenta. Las notificaciones push son independientes
de los recordatorios locales, que Android programa en el dispositivo. Consulta [Recordatorios](../features/reminders.md#push-notifications).

### Google Play Billing \{#google-play-billing}

Suscribirse desde la aplicación ya está construido, y **por ahora está desactivado**. **Tu plan** muestra el plan que tienes y lo que
incluye, y un plan contratado en la web funciona aquí igualmente. Cuando se active, Google Play se encargará de la compra en tu moneda, y
LifeWell la comprobará con Google antes de que cambie tu plan. Consulta [Planes](../plans.md#on-android).

## Actualizaciones inalámbricas \{#over-the-air-updates}

LifeWell integra paquetes firmados de Native Update para las instalaciones de Android compatibles. La aplicación comprueba cada paquete
antes de aplicarlo y puede conservar una actualización ya aplicada tras un inicio en frío. La clave pública de firma va dentro de la
compilación nativa, así que una instalación anterior sin esa clave no puede empezar a recibir estas actualizaciones más adelante. El código
nativo y los permisos siguen llegando por Google Play. El registro de versiones de la aplicación también te avisa cuando una versión más
reciente exige actualizar.

## iOS \{#ios}

[Se retiró el 16 de julio de 2026.](./ios.md)
