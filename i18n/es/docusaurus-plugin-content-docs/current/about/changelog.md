---
title: "Historial de cambios: LifeWell 3.0 y después"
description: "LifeWell 3.0 (versión 3.22.0) es una reconstrucción completa. Qué trajo, qué ha añadido cada versión desde entonces y qué se retiró."
keywords: [lifewell 3.0, lifewell 3.22.0, lifewell 3.32.0, historial de cambios, notas de versión, novedades]
topics: [about, changelog]
sidebar_position: 2
sidebar_label: "Historial de cambios"
---

# Historial de cambios \{#changelog}

Una reconstrucción completa de la aplicación 2.x. El mismo producto, escrito de nuevo, sobre otro backend.

:::warning[3.22.0 reinicia tu registro]
**IMPORTANTE: LifeWell 3.0 empieza de cero. Los datos que registraste en versiones anteriores no se trasladan: esta versión usa un sistema de
cuentas nuevo y tus entradas anteriores no se migran.**

El backend se reemplazó **sin ninguna vía de migración**. El registro que guardaba la 2.x no se traslada. Fue una decisión tomada a propósito
cuando la aplicación no tenía usuarios reales, y se dice con claridad porque, desde dentro, un reinicio a propósito y un fallo catastrófico se
ven igual.

Si todavía tienes la versión 2 en Android, su página de exportación puede darte un PDF o un CSV de tus datos de salud antes de actualizar.
:::

Lo nuevo:

- Reconstruida desde cero: más rápida, más ligera y organizada en torno a las personas y los momentos de tu vida: la familia, los recuerdos y el
  día a día, con la salud, la mente y las etapas de la vida alrededor.
- Tus fotos y archivos se guardan en tu propio Google Drive. LifeWell conserva una referencia al archivo, no el archivo.
- Inicio de sesión con Google en todos los dispositivos.

El resto de esta página es la versión larga de esos puntos.

## Enero de 2027 \{#january-2027}

Dos personas pueden hacer más cosas juntas, y la búsqueda encuentra más. La web ya tiene todo esto. Android lo recibe con la 3.32.0.

- **Lo que alguien comparte contigo se abre en tu lado.** Cada parte tiene su propia página, con la forma que tiene en el lado de esa
  persona. Puedes dejar un comentario o añadir una entrada donde te lo permitió. Consulta
  [Un nivel para una persona conectada](../domains/sharing.md#a-level-for-a-connected-person).
- **Una invitación llega a su persona.** Quien no tiene cuenta recibe un solo correo, con la línea que le escribiste, y tu solicitud le
  espera hasta que entra. Una invitación que nadie responde termina a los 30 días. Consulta
  [Cuando alguien te invita](../domains/people.md#when-somebody-invites-you).
- **Cada profesional escribe su propia ficha**: quién es, cuándo tiene horas libres y, si lo pide, una comprobación de su número de
  inscripción. Consulta [Tu propia ficha](../features/professionals.md#a-listing-of-your-own).
- **Un mensaje dice cuándo se leyó.** Cualquiera de las dos personas puede desactivarlo, y entonces no se le dice a ninguna. Consulta
  [Conversaciones](../features/community-and-chats.md#chats).
- **Puedes eliminar lo que escribiste en un grupo**, también las publicaciones sin tu nombre. Consulta
  [Comunidad](../features/community-and-chats.md#community).
- **Tus notificaciones dicen más**: una respuesta a tu pregunta, un inicio de sesión en un dispositivo nuevo, una grabación que está
  lista. Consulta [Tus notificaciones](../features/reminders.md#your-notifications).
- **La búsqueda encuentra una palabra en sus otras formas**, también en ruso, árabe e hindi, y un acento que omites no cambia el
  resultado. Consulta [Buscar](../features/search.md).
- **Un navegador que le pediste a LifeWell que recordara se recuerda durante 30 días.** La aplicación para Android no tiene esa casilla:
  un código en cada inicio de sesión, y la sesión sigue abierta. Consulta
  [Verificación en dos pasos](../developers/two-step-sign-in.md).
- **La barra de la parte inferior del teléfono se pliega**, y se queda como la dejaste.
- **El corazón ahora es un petirrojo**, en la aplicación, en este sitio y en tu teléfono.

## Diciembre de 2026: 3.32.0 \{#december-2026-3320}

Diez idiomas, y puertas que abres tú. La web ya tiene todo esto. Android lo recibe con la versión que lleva este número.

- **LifeWell se lee en diez idiomas.** El árabe y el urdu se leen de derecha a izquierda, y los correos también llegan en tu idioma. Consulta
  [Idioma y unidades](../concepts/language-and-units.md).
- **Speak.** Cuentas lo que pasó, LifeWell escribe lo que entendió y nada entra en tu registro hasta que lo hayas leído.
- **Verificación en dos pasos, si la quieres**: un código de tu teléfono después de Google y diez códigos de recuperación para el día en que
  te falte el teléfono. Consulta [Verificación en dos pasos](../developers/two-step-sign-in.md).
- **Ajustes tiene un lugar para otras aplicaciones**: una clave para un script, una conexión para un asistente de IA, mensajes a tu propio
  servidor, una dirección de calendario. Cada una puede hacer lo que permitiste y nada más, y puedes ponerle fin. Consulta
  [Desarrolladores](../developers/index.md).
- **Pro y Family se pueden pagar con tarjeta**, cada mes o cada año. Consulta [Planes](../plans.md).
- **Un recorrido breve en las páginas que lo necesitan**, y una página que muestra cómo funciona LifeWell de principio a fin. Consulta
  [El recorrido por la página y la guía de la aplicación](../getting-started/tours-and-walkthrough.md).

En Android, esa versión también trae:

- **Entradas sin conexión.** El agua, el estado de ánimo y los pasos que registras sin conexión se quedan en tu teléfono y se envían cuando
  vuelve la conexión. Consulta [Sin conexión y sincronización](../concepts/offline-and-sync.md).
- **Un historial de ubicaciones, si decides registrarlo.** Es aproximado y funciona en segundo plano: una notificación sigue visible, los
  puntos se redondean a unos 100 metros y se guardan hasta 90 días, y solo llegan a tu cuenta si guardas una copia en ella. Consulta
  [Historial de ubicaciones](../features/maps.md#location-history).

## 29 de octubre de 2026 \{#29-october-2026}

- **La página de inicio aparece antes en un teléfono.** Sus estilos viajan ahora dentro de la página, así que la primera pantalla ya no espera un
  archivo aparte, y la pausa más larga del arranque es más corta.
- **El enlace al perfil dice de quién es.** Los lectores de pantalla ahora leen *“Tu perfil”* con tus iniciales, y todos los enlaces que abren otra
  pestaña lo dicen.
- **Una política de seguridad del navegador se aplica en todas las páginas.** Enumera los servicios desde los que LifeWell puede cargar scripts,
  conexiones y marcos, y el navegador rechaza cualquier otra cosa.
- **Las páginas privadas nunca se ofrecen a los buscadores como la página de inicio.** Una dirección de dentro de la aplicación les pide ahora que no
  la incluyan.
- **Un paso que no existe se limpia de la dirección.** Abrir *Cómo funciona LifeWell* en un paso que no es ninguno de sus seis lleva al primero y quita
  el número sobrante.

## 27 y 28 de octubre de 2026 \{#27-and-28-october-2026}

- **Las fotos de un documento de identidad se guardan, y se eliminan.** Al añadir el frente y el reverso del documento de una persona se guardan las dos
  fotos, y al quitar el documento se eliminan. Consulta [Fotos del documento de identidad](../domains/people.md#identity-card-pictures).
- **Una plaza de Family envía su aviso.** Dar una plaza a una persona de tu familia conectada contigo, o quitársela, ahora llega a su bandeja de entrada.
- **Un nombre largo ahora avisa.** En un nombre caben hasta 60 caracteres, y uno más largo dice *Supera los 60 caracteres. Basta un nombre de pila o “Mamá”.*
- **La página de permisos nombra tres grupos más** que Android concede al instalar la aplicación: el contador en el icono de la aplicación, la recepción de
  notificaciones y las compras en Google Play. Consulta [`/permissions`](https://lifewellapp.com/permissions).
- **Un icono nuevo.** El icono, la pestaña del navegador y la pantalla de arranque de Android llevan ahora la marca del encabezado de la aplicación. La
  aplicación para Android lo muestra desde su siguiente actualización en Google Play.

## Octubre de 2026: versiones 3.23 a 3.25 \{#october-2026-323-to-325}

La versión 3.25.0 llegó a Google Play y a la web en octubre. La aplicación web se actualiza sola; la aplicación para Android recibe los mismos
cambios como una actualización inalámbrica.

- **Primero las personas.** La página de inicio ahora dice *“Las personas y los momentos de tu vida, en un solo lugar.”* Los menús empiezan contigo, la familia y el trabajo, y los
  recuerdos; en un teléfono, la barra inferior muestra Hoy, Personas, Speak, Recuerdos y Más. Consulta [Personas](../domains/people.md).
- **Un recorrido en las páginas que importan.** El botón del recorrido está en el encabezado, y cada una de esas páginas muestra una indicación
  una sola vez. Puedes omitir un recorrido, cerrarlo o saltar a cualquier paso, en un teléfono igual que en una computadora.
  [`/how-lifewell-works`](https://lifewellapp.com/how-lifewell-works) recorre toda la aplicación con pantallas reales. Consulta
  [El recorrido por la página y la guía de la aplicación](../getting-started/tours-and-walkthrough.md).
- **Tareas en curso.** Las exportaciones y las grabaciones que Speak está leyendo aparecen en `/jobs`, con una notificación cuando una exportación está
  lista. Consulta [Tareas en curso](../your-data/export.md#jobs).
- **Una primera pantalla más rápida.** Las páginas públicas ahora llegan ya dibujadas, antes de que se ejecute ningún script.
- **Compartir una cita en una conversación.** *Compartir algo de mi registro* envía un enlace a una cita próxima, nunca una copia de tu registro. Consulta
  [Compartir una cita en una conversación](../features/community-and-chats.md#sharing-an-appointment-in-a-chat).
- **La página de permisos nombra el micrófono.** En la web, el navegador lo pide solo mientras grabas en Cuéntalo. Consulta [`/permissions`](https://lifewellapp.com/permissions).
- **En Pro y Family, la IA sigue funcionando cuando el crédito gratuito descansa.** El crédito gratuito de IA se gasta en cupos por hora. Cuando
  no está disponible, responde un modelo de pago de bajo costo dentro del cupo normal del plan, así que no se concede ni se cobra nada
  adicional. En Free, la IA espera, y una grabación que envíes mientras tanto se guarda y se convierte en registros cuando vuelve. La
  [política de privacidad](https://lifewellapp.com/privacy) nombra todos los servicios de IA que intervienen.

## 25 de septiembre de 2026 \{#25-september-2026}

- **Los precios están en dólares estadounidenses.** Pro cuesta $9.99 al mes o $99.90 al año. Family cuesta $8.99 por plaza al mes o $89.90 por plaza al
  año, desde tres plazas y sin límite superior; eliges el número y repartes las plazas después, solo a personas que ya están conectadas contigo como
  familia. Una plaza no comparte nada, cualquiera de las dos partes puede ponerle fin y, si el plan termina, terminan todas las plazas. La compra en Android
  usa Google Play Billing, pero está desactivada a la espera de las pruebas en un dispositivo y en la tienda; la aplicación no enlaza a otra forma de pago. Consulta [Planes](../plans.md#family-seats).
- **Elegir un número de tus contactos.** Un botón *Contactos* junto a cada campo de teléfono te deja elegir un número. Android pide leer y cambiar los
  contactos como un solo permiso; LifeWell solo lee el contacto que eliges y nunca cambia tu agenda. Consulta [Personas](../domains/people.md#choosing-a-number-from-your-contacts).
- **Fotos del documento de identidad de una persona de tu registro:** el frente y el reverso, guardados en LifeWell, cifrados. Solo los administradores las
  abren, para una comprobación, y nunca se te muestran a ti, ni a la persona, ni en ningún enlace. Consulta [Personas](../domains/people.md#identity-card-pictures).
- **Un menú más corto.** Marca cualquier página con la estrella para tenerla en *Favoritos*, al principio del menú, hasta 12. *Todas las
  páginas*, al pie del menú, lo muestra todo; una página que tiene otras al lado termina con una fila *Más en …*; y *Cerrar sesión* es más fácil
  de encontrar: bajo tu nombre en un teléfono, al pie de la barra lateral en una computadora, en tu perfil y en primer lugar en Ajustes →
  Seguridad.
- **Pedirle a alguien que se conecte es una sola solicitud.** Cuando no se puede enviar, porque su ficha no tiene correo electrónico, porque la dirección es
  la tuya o porque lo pediste demasiadas veces, la aplicación dice cuál es el motivo.

## Los dos números de versión \{#the-two-version-numbers}

La ficha de la tienda llama a esta versión **LifeWell 3.0**. La compilación lleva el número **3.22.0**. Son la misma versión.

El número del medio en el nombre de una versión de LifeWell es su código de versión de Android, y este es el 22, así que el nombre tiene que ser 3.22.0 y la
compilación se niega a hacerse si no lo es. Las notas de cada versión aparecen en la [ficha de Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.lifewell).

## El backend cambió \{#the-backend-changed}

De la base de datos documental que usaba la aplicación 2.x, a Postgres.

El motivo no es la moda. La aplicación 2.x agotó una cuota diaria gratuita de lecturas y dejó de funcionar durante un día, hasta que la cuota se
restableció. Además, compartir una parte de un registro con una persona concreta es una cuestión de filas, y Postgres la responde en la base de
datos, no en un archivo de reglas que tiene que seguir el paso de cada consulta.

Las consecuencias que puedes notar: no hay una cuota de lecturas que se agote, todas las listas tienen un límite en la base de datos y las reglas para compartir se
aplican donde están los datos.

## Un solo almacén detrás de todos los seguimientos \{#one-store-behind-every-tracker}

`/tracking`, `/health/water` y la acción rápida del panel eran tres lugares que escribían el mismo número y dejaban de coincidir. Ahora son tres
vistas de un mismo almacén. Un vaso registrado en una de ellas aparece en las otras.

## Nuevo en esta versión \{#new-in-this-release}

- **[Calendario y citas](../features/calendar-and-appointments.md)**, con una lista de comprobación en cada cita.
- **[Recordatorios](../features/reminders.md)**, con tres interruptores generales y horas de silencio en cada dispositivo. Los de una entrada del
  calendario o una pausa en el escritorio los entrega el propio Android; los de un medicamento aparecen en la bandeja de entrada de LifeWell.
- **[Comunidad y conversaciones](../features/community-and-chats.md)**: grupos, publicaciones, respuestas, mensajes, bloqueos y una vía de moderación que nunca le dice
  a un autor quién lo reportó.
- **[Profesionales](../features/professionals.md)**, con una verificación que afirma exactamente una cosa.
- **[Donación de sangre](../features/blood-donation.md)**, con unos datos de contacto que se dan una sola vez y se pueden retirar.
- **[La lista de compras](../features/shopping-list.md)**, que se puede compartir como texto simple.
- **[Seis interruptores de áreas](../domains/overview.md#switching-an-area-off)**: desactiva un área sin eliminar nada.
- **[Compartir](../domains/sharing.md)**, la séptima área y la única sin interruptor: un enlace puede mostrar un seguimiento, tus medicamentos o
  un árbol, con una pestaña para cada cosa que compartes.
- **[Pantallas según el género](../getting-started/first-run.md#the-one-answer-that-changes-what-you-see)**: una respuesta decide si aparecen seis pantallas de etapas de
  la vida.
- **[Exportación en tres formatos](../your-data/export.md)**, creada en tu dispositivo, y además exportaciones programadas en un plan de pago.
- **[Un solo panel de apariencia](../concepts/appearance.md)** con ocho ajustes, que se aplican antes de que aparezca nada.
- **[Un panel de administración](../admin.md)** sobre un registro de auditoría en el que nadie puede escribir directamente.
- **[Un programa de invitaciones](../features/referrals.md)**, que cuenta una cuenta nueva confirmada y nunca un clic.

## Lo que se quitó \{#removed}

- **iOS.** Se retiró el 16 de julio de 2026, porque no hay una cuenta de Apple Developer. Consulta [iOS](../platforms/ios.md).
- **La extensión de navegador.** Nunca se publicó, así que no hay nada que instalar. Consulta
  [Extensión de navegador](../platforms/browser-extension.md).
- **Las calculadoras que repetían las de ZTools.** Sus catorce direcciones redirigen allí. Consulta [Herramientas](../features/tools.md).

## Lo que no está construido, o no está activado \{#not-built-yet}

Dicho aquí, en un solo lugar, para que nada en este sitio tenga que leerse con esperanza:

| | |
|---|---|
| Suscribirse desde la aplicación para Android | Construido, y desactivado por ahora. [Planes](../plans.md#on-android) |
| Notificaciones push por lo que ocurre en tu cuenta | No está construido. Las notificaciones push llevan mensajes del equipo de LifeWell. [Recordatorios](../features/reminders.md#push-notifications) |
| Editar una publicación que escribiste | No está construido. Puedes eliminarla. [Comunidad y conversaciones](../features/community-and-chats.md) |
| Dibujar por tu cuenta un vínculo entre dos personas | No está construido. Un vínculo viene de una respuesta a un enlace de árbol que decides conservar, o de una aplicación que conectaste. [Personas](../domains/people.md) |
