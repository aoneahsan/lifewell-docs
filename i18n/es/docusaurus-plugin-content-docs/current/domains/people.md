---
title: "Personas: familia, amigos y trabajo"
description: "Donde empieza LifeWell: tú, las personas que te importan y lo que sabes de ellas. Árboles, conexiones, lugares, mensajes, comunidad y directorios."
keywords: [árbol familiar de lifewell, árbol laboral, contactos, selector de contactos, foto del documento de identidad, comunidad, chats, profesionales, donantes de sangre]
topics: [domains, people]
sidebar_position: 2
sidebar_label: "Personas"
---

# Personas \{#people}

Aquí empieza LifeWell. Empiezas por ti, añades a quienes te importan, familia por un lado y trabajo por el otro, y conservas
lo que sabes de esas personas y los momentos que comparten.

## Las personas de tu registro \{#people-1}

`/people` es un registro de las personas de tu vida: qué relación tienen contigo y los datos que de otro modo tendrías en
cuatro sitios. Cuando añades a alguien, esa persona no recibe ningún aviso. Si le envías una invitación, recibirá un solo
correo que dice que la añadiste, sin ningún dato de tu registro.

`/people/import` trae una lista en lugar de hacerte escribirla. Pega una lista de nombres, o elige una exportación de
contactos (.vcf) o una hoja de cálculo guardada como CSV. Admite hasta 200 nombres a la vez, lee solo los nombres y te muestra
a todas las personas encontradas antes de guardar nada. El archivo se lee en tu navegador y nunca se sube.

### Elegir un número de tus contactos \{#choosing-a-number-from-your-contacts}

En Android, cada campo de teléfono tiene un botón **Contactos**. Al pulsarlo, el teléfono muestra tus contactos. Eliges uno y LifeWell solo lee su nombre y sus números; conserva únicamente el
número que elijas. Android pide leer y cambiar los contactos en un mismo permiso, y solo lo pide cuando pulsas Contactos.
LifeWell nunca añade, cambia ni elimina un contacto, y tu agenda nunca se sube, nunca se recorre y nunca se guarda. Si dices
que no, escribes el número: todos los campos de teléfono funcionan de las dos maneras.

### Fotos de un documento de identidad \{#identity-card-pictures}

En la ficha de una persona de tu registro puedes añadir una foto del frente y del reverso de su documento de identidad, en
JPEG, PNG o WebP, hasta 5 MB por lado. Un número por sí solo puede estar mal escrito; la foto es lo que se usa para comprobarlo si
alguna vez se cuestiona una coincidencia.

- **Dónde se guarda:** en LifeWell, cifrada, y no en tu Google Drive.
- **Quién puede abrirla:** solo los administradores de LifeWell, para hacer una comprobación, y cada apertura queda en el registro de
  auditoría con quién la abrió y cuándo. Tú puedes ver que está guardada, su tamaño y la fecha en que la añadiste, pero no
  la foto en sí.
- **Quién nunca la ve:** la persona del documento, las personas con las que tienes una conexión y quien abra un enlace compartido.
- **Cómo se elimina:** quitar la foto, eliminar a esa persona o eliminar tu cuenta la retira del almacenamiento activo. Una
  copia anterior permanece en las copias de seguridad manuales cifradas hasta su rotación.

### Falta el correo electrónico \{#email-needed}

El filtro **Falta el correo electrónico** de la página Personas (`/people?filter=email-needed`) muestra a las personas de tu registro que no tienen correo electrónico, salvo aquellas de las que ya indicaste que no lo tienen. Quienes importas solo por su nombre
llegan sin dirección, así que aparecen aquí. Si indicas que una persona no tiene correo electrónico, sale de la lista. Cuando
no falta ninguno, la página lo dice: *Todas las personas de tu registro tienen un correo electrónico o indicaste que no lo
tienen.* A esa dirección se envía [una solicitud de conexión](#when-somebody-invites-you).

## Árboles \{#trees}

- **`/people/family-tree`:** tu familia, cada persona en el lugar que le corresponde por su relación contigo.
- **`/people/work-tree`:** la misma idea para colegas y quién responde ante quién.

Los dos salen de las mismas personas y relaciones guardadas, así que quien está en ambos es un solo registro, no dos.

Un vínculo entre dos personas viene de una respuesta a un enlace de árbol que decides conservar, o de una aplicación que
conectaste. No existe una pantalla para dibujarlo por tu cuenta.

## Conexiones y grupos \{#connections-and-groups}

- **`/people/connections`:** personas que también usan LifeWell y aceptaron tener una conexión contigo. En el menú está
  dentro de [Compartir](./sharing.md), como *Compartir con alguien cercano*. En la página de cada persona eliges
  [un nivel para cada parte de tu registro](./sharing.md#a-level-for-a-connected-person).
- **`/people/family-groups`:** tres grupos de personas: **Círculo cercano**, **Familia** y **Círculo amplio**. Cada uno solo
  determina el nivel sugerido en la página de esa persona. Mover a alguien de grupo no comparte ni deja de compartir nada.
  Una plaza del plan Family solo puede ser para alguien que esté entre tus conexiones y en tu grupo Familia, y una plaza
  tampoco comparte nada; consulta [Plazas Family](../plans.md#family-seats).

Pedirle a alguien que se conecte contigo es una sola solicitud, desde su ficha en tu registro o con **Invitar a alguien a
conectarse** en `/people/connections`, donde puedes añadir una línea para esa persona. Quien ya tiene cuenta encuentra la
solicitud en LifeWell, con tu línea al lado, y no recibe ningún correo. Quien no la tiene recibe un solo correo: salen como
máximo veinte al día, y uno a la misma dirección en 30 días. Si su ficha no tiene correo electrónico, si la dirección es la
tuya, si ya tienen una conexión o si has preguntado demasiadas veces, la aplicación te dice cuál es el motivo en lugar de
fallar en silencio. [Falta el correo electrónico](#email-needed) muestra a todas las personas de tu registro que aún no
tienen una dirección.

### Cuando alguien te invita \{#when-somebody-invites-you}

Si alguien te invita antes de que tengas una cuenta de LifeWell, recibes un correo con un enlace y con la línea que te
escribió, si escribió alguna. Abre el enlace, crea tu cuenta y termina la configuración: la invitación se conserva y su
solicitud de conexión te está esperando cuando entras.

| Quién | Aviso | Qué indica | Acción |
|---|---|---|---|
| Tú | *[su nombre] quiere conectarse contigo* | Su solicitud de conexión te está esperando. | *Revisar la solicitud* |
| Quien te invitó, si tu cuenta es nueva | *[tu nombre] se unió a LifeWell* | La persona que invitaste ya tiene una cuenta. | *Ver su página* |
| Quien te invitó, si aceptas | *[tu nombre] aceptó tu solicitud* | Ahora tienen una conexión. | *Lo que puede ver* |

Si aceptas, las dos cuentas quedan conectadas. No se comparte nada, en ninguna dirección, hasta que una de las dos personas elija
qué compartir. Si rechazas, a la otra persona solo se le dice que la solicitud está cerrada, y no puede volver a pedírtelo durante
treinta días.

Una invitación que nadie responde caduca sola a los 30 días, y a quien la envió se le avisa tres días antes. Cada correo de
invitación lleva un enlace que detiene las invitaciones a tu dirección, con un clic y sin cuenta.

## Lugares \{#places}

`/maps` reúne los lugares guardados y las vistas que relacionan recuerdos, notas, personas y eventos con los nombres de lugar
de tu registro. No deduce coordenadas geográficas de esos registros.

`/people/location-tracking` es una función aparte que solo se activa si tú quieres, desactivada de forma predeterminada: el
registro de tu ubicación en segundo plano en la aplicación de LifeWell para Android. Los puntos se guardan con una precisión
aproximada de 100 metros, durante 90 días, y se quedan en ese dispositivo salvo que también actives una copia en tu cuenta.
`/people/location-history` muestra los puntos, `/people/journeys` los presenta como los días en que te moviste, y un solo
botón elimina todo el historial. Más detalles en [Mapas y lugares](../features/maps.md#location-history).

:::note[No se comparte la ubicación entre cuentas]
Tu historial de ubicaciones es tuyo. Un enlace puede llevar un seguimiento, tus medicamentos o un árbol, y nada más. Un nivel
para una persona conectada llega a [29 partes de tu registro](./sharing.md#a-level-for-a-connected-person), y el historial no
es una de ellas. No es que la pantalla no ofrezca la opción: en la base de datos no hay dónde anotar que se comparte.
:::

## Mensajes \{#messages}

`/chats` son mensajes de persona a persona entre cuentas conectadas. Una conversación con un
[profesional](../features/professionals.md) usa el mismo mecanismo, marcada como otro tipo de conversación.

La exportación incluye **los mensajes que enviaste tú**. Las palabras de la otra persona son parte de su propio registro.

## Comunidad \{#community}

`/community` es un conjunto de grupos con publicaciones y respuestas. Los grupos son un catálogo compartido, no algo que tú
creas, y todas las publicaciones tienen la misma vía de moderación. Únete a los que encajen con tu vida ahora. Puedes salir de
cualquiera cuando quieras; lo que escribiste allí se queda hasta que lo elimines.

Puedes bloquear a alguien: al reportar una publicación, marca que también quieres ocultar las publicaciones de esa persona.
En **Personas que bloqueaste**, dentro de **Ajustes → Compartir**, puedes deshacerlo. A quién no quieres ver es decisión tuya y parte de tu registro, y está en la exportación.

## Profesionales \{#professionals}

`/professionals` es un directorio de profesionales que se han incluido por su cuenta. Un número de inscripción solo aparece en
una ficha después de que lo encontremos, a su nombre, en el registro público que indicaron. Consulta
[Profesionales](../features/professionals.md).

## Donación de sangre \{#blood-donation}

`/blood-donors` es un directorio público. Puedes añadir tu ficha desde `/profile/blood-donor`. Consulta [Donación de sangre](../features/blood-donation.md).

## Compartir \{#sharing}

Todo lo anterior responde a un único modelo para compartir, que es un área propia: [Compartir](./sharing.md). Nada de esto es
visible para otra cuenta salvo que tú lo hayas decidido.
