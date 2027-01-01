---
title: Servicios externos
description: "Todos los servicios externos con los que habla LifeWell: para qué sirve cada uno, qué recibe y por qué uno sin clave se omite en lugar de fallar."
keywords: [integraciones de lifewell, servicios externos, supabase, google drive, polar, anthropic, sentry, amplitude, clarity, onesignal]
topics: [reference, privacy]
sidebar_position: 3
---

# Servicios externos \{#third-party-services}

Todo aquello con lo que habla LifeWell y que no es LifeWell. Aparte de la base de datos, sin la cual no puede funcionar, **cada uno está desactivado
cuando falta su clave**: un servicio sin configurar se omite por completo en lugar de fallar en marcha.

Lo que conectas tú (un asistente de IA, una dirección de webhook, un calendario que lee el tuyo) recibe lo que le permitiste, y se describe en
[Desarrolladores](../developers/index.md).

## Tu registro \{#your-record}

| Servicio | Función | Datos que recibe |
|---|---|---|
| **Supabase** | Base de datos e inicio de sesión | Todo lo que registras. Es el almacén |
| **Cuenta de Google** | Inicio de sesión | Tu nombre y dirección de correo, enviados por Google a LifeWell |
| **Google Drive** | Tus fotos y archivos | Los propios archivos en **tu** Drive, con permiso limitado a los creados por LifeWell |
| **Cloudflare** | Aloja la aplicación web | Las solicitudes al sitio, incluidas tu dirección IP y los datos de tu navegador |
| **Open Food Facts** | Encuentra un alimento envasado por el número que aparece bajo su código de barras, cuando escribes uno | Ese número, y lo que ve cualquier sitio web cuando se le pide una página. No se envía nada de un alimento que LifeWell ya tiene en su propia lista |

Solo se inicia sesión con Google, así que **nunca vemos ni guardamos una contraseña**.

## Qué va a una IA \{#what-goes-to-an-ai}

| Servicio | Función | Datos que recibe |
|---|---|---|
| **Anthropic** | Redacta las respuestas de la IA: una estimación de un alimento, una nota sobre tus mediciones y los registros que propone a partir de una grabación de Cuéntalo | Solo lo que lleva esa única solicitud |
| **OpenAI** | Responde cuando Anthropic no está disponible, y siempre que añades tu propia clave de OpenAI | Lo mismo, en las solicitudes que responde |
| **Groq** | Crea en el servidor la versión escrita de una grabación de Cuéntalo | La grabación misma, durante el tiempo que lleva transcribirla |
| **El servicio de voz de tu navegador** | La versión escrita en tiempo real mientras hablas | Tu voz mientras hablas. El navegador elige el servicio, que puede enviar el audio a los servidores del proveedor del navegador |

[Privacidad y seguridad](../concepts/privacy-and-security.md#what-goes-to-an-ai) dice qué lleva cada solicitud, y qué no va nunca.

## Pagar un plan \{#paying-for-a-plan}

| Servicio | Función | Datos que recibe |
|---|---|---|
| **Polar** | Recibe los pagos con tarjeta en la web, como revendedor y comerciante registrado | Tu dirección de correo electrónico, tu nombre, tu país de facturación, la tarjeta con la que pagas, el plan que compraste y tu identificador de cuenta de LifeWell. LifeWell nunca ve la tarjeta |
| **Google Play Billing** | Suscripciones dentro de la aplicación para Android | Hoy, nada: está construido, y desactivado por ahora. Consulta [Planes](../plans.md#on-android) |

Nada de tu registro llega a ninguno de los dos.

## Avisos para ti \{#telling-you-things}

| Servicio | Función | Datos que recibe |
|---|---|---|
| **OneSignal** | Notificaciones push opcionales | Después de que activas las notificaciones push en un dispositivo, la suscripción de ese dispositivo y tu identificador de cuenta de LifeWell. Ninguna de tus entradas |

Las notificaciones push son **solo de recepción** a propósito: la aplicación suscribe un dispositivo y te lleva al lugar correcto cuando tocas una. El
equipo de LifeWell puede enviar un anuncio; la aplicación no envía automáticamente mensajes push por lo que ocurre en tu cuenta. Los recordatorios no
pasan por OneSignal: un recordatorio de Android se programa en el dispositivo, y el aviso de un medicamento aparece en la bandeja de entrada de
LifeWell. Consulta [Recordatorios](../features/reminders.md#push-notifications).

## Cómo sabemos que el producto funciona \{#how-we-know-the-product-works}

| Servicio | Función | Datos que recibe |
|---|---|---|
| **Google Analytics 4** | Qué páginas se usan | La página, el nombre del evento y propiedades de una lista permitida, el tipo de dispositivo y, más o menos, de qué parte del mundo vino la visita |
| **Amplitude** | Qué acciones se realizan | La página, el nombre del evento y propiedades de una lista permitida |
| **Microsoft Clarity** | Reproducir sesiones, para encontrar dónde falla una pantalla | Algunas páginas públicas, mientras no has iniciado sesión. No se carga en tu registro con sesión iniciada |
| **Sentry** | Errores | El fallo, la pantalla y la versión. Sin nombre, sin correo electrónico y sin dirección IP |

**Ninguno lleva el contenido de tu registro.** Una propiedad de un evento solo pasa si está declarada en el catálogo de eventos y su valor supera una
comprobación de tipo, así que no pueden pasar una frase, una dirección de correo ni una medición. Los filtros se prueban enviándoles identificadores
reales, y la prueba falla si alguno sobrevive.

Clarity no recibe ningún identificador de cuenta de LifeWell. Los otros tres sí, una vez que inicias sesión, así que no son anónimos.

## Protección de los formularios \{#keeping-the-forms-usable}

| Servicio | Función |
|---|---|
| **Cloudflare Turnstile** | Una comprobación contra bots en los formularios de contacto y de participación, y en una respuesta a un registro compartido |

Turnstile recibe señales del navegador y del dispositivo. No recibe lo que escribes en esos formularios.

## Archivos y correo saliente \{#files-and-outbound-email}

Las grabaciones de Cuéntalo, las copias programadas, las fotos de un documento de identidad y el comprobante de una transferencia se guardan en nuestro
propio servicio de almacenamiento. Tus fotos y archivos no: están en tu Google Drive. [Dónde vive tu registro](../your-data/where-it-lives.md) enumera
todos los lugares.

Los correos de LifeWell salen por el mismo servicio y no por una plataforma de correo de terceros. Recibes uno cuando se crea o se elimina tu cuenta,
cuando una copia programada está lista, cuando alguien te da una plaza de Family o pregunta por tu grupo sanguíneo, y cuando cambia algo que puede llegar
a tu cuenta: una clave de acceso, una dirección de webhook, un calendario compartido, una aplicación conectada o la verificación en dos pasos. Una
invitación va a la dirección que un miembro nos pidió invitar. Si llegas desde uno de nuestros correos, anotamos cuál fue; la
[política de privacidad](https://lifewellapp.com/privacy) dice para qué.

## Actualizaciones inalámbricas \{#over-the-air-updates}

La aplicación para Android recibe paquetes firmados de Native Update, un servicio nuestro. Este sabe qué versión está instalada, el idioma del teléfono y
tu dirección IP, asociados a un número aleatorio creado solo para esa instalación. Si la aplicación sigue en una versión demasiado antigua, también sabe
el modelo del teléfono, su versión de Android, el tipo de conexión y las actualizaciones que probó. No recibe ningún nombre, ninguna cuenta y nada de tu registro. Las versiones nativas
llegan por Google Play. Consulta [Android](../platforms/android.md#over-the-air-updates).

## Lo que falta a propósito \{#what-is-deliberately-absent}

- **Ninguna red publicitaria**, y ningún código publicitario de terceros.
- **Ningún intermediario de datos, y ninguna venta de nada.**
- **Ningún backend de Firebase.** La aplicación 2.x funcionaba sobre la base de datos documental de Google; la 3.0.0, no. Uno de los defectos que corrige
  esta reconstrucción es el agotamiento de la cuota de lecturas, que dejó la aplicación 2.x sin servicio durante un día.
- **Ningún proveedor de mapas.** LifeWell no muestra ningún mapa de calles, así que ningún servicio de mapas sabe dónde estás.
- **Ninguna conexión con un calendario externo.** No se lee nada de Google Calendar ni de ningún otro, y nada se escribe en ellos. Un calendario puede
  leer el tuyo a través de una [dirección privada](../developers/calendar-feeds.md) que creas tú.
