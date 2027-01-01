---
title: Claves de acceso y autenticación
description: "Cómo demuestra un script o una aplicación que puede leer tu registro de LifeWell: claves de acceso y sus permisos, OAuth, límites y códigos de error."
keywords: [token de acceso de lifewell, clave de api de lifewell, autenticación de la api de lifewell, oauth de lifewell, permisos de api, límites de solicitudes]
topics: [developers, api, security]
sidebar_position: 2
last_update:
  date: 2026-12-26
  author: El equipo de LifeWell
---

# Claves de acceso y autenticación

Una clave de acceso, que otros productos llaman token de acceso personal, es un secreto largo que creas en **Ajustes → Otras aplicaciones** y que
envías con cada solicitud a la API como `Authorization: Bearer <key>`. Lleva los permisos que marcaste, caduca en la fecha que elegiste y puedes
eliminarla pulsando dos veces. Una aplicación que quiere conectarse en tu nombre usa OAuth, así que a ella nunca le entregas una clave.

## ¿Cómo creo una clave? \{#how-do-i-create-a-token}

1. Abre **Ajustes → Otras aplicaciones → Claves de acceso** y elige **Crear una clave**.
2. Di qué la utilizará. *Calendario de la cocina* dice más, pasado el tiempo, que *clave 1*.
3. Marca qué puede ver y cambiar, y elige cuándo caduca.
4. LifeWell muestra la clave, con un botón para copiarla. Guárdala en un lugar seguro antes de salir de la página.

Para crear una clave, debes haber iniciado sesión durante los últimos 10 minutos. Si hace más tiempo, LifeWell te pide que inicies sesión de nuevo y te
trae de vuelta.

Después, la lista muestra de cada clave el nombre, lo que puede hacer, los primeros caracteres, cuándo se creó, cuándo se usó por última vez y cuándo
caduca. Nunca muestra la clave entera. LifeWell te envía un correo cada vez que se crea una clave, así que una que no creaste tú no pasa inadvertida.

## ¿Puedo volver a ver una clave? \{#can-i-see-a-token-again}

Sí, durante los **10 minutos posteriores a iniciar sesión**. Elige **Revelar** en la fila de la clave:

- **Iniciaste sesión hace menos de 10 minutos:** se muestra la clave.
- **Iniciaste sesión hace más tiempo:** LifeWell lo dice y ofrece **Inicia sesión de nuevo para revelarlo**, que te trae de vuelta a la misma página.
- **La verificación en dos pasos está activada:** un código de tu aplicación de autenticación reemplaza al nuevo inicio de sesión. El código con el que
  entraste vale durante 10 minutos; un navegador que omite el código no cuenta.

Mantener la sesión abierta durante días es cómodo, y es también exactamente lo que hay en una computadora robada. Un inicio de sesión reciente es la
prueba de que quien lo pide eres tú. Una clave se puede revelar 10 veces por hora como máximo, y cada vez queda anotada en tu cuenta. Una clave nunca se
envía por correo.

## ¿Qué significan los permisos? \{#what-do-the-scopes-mean}

Cada parte de tu registro tiene hasta tres permisos:

| Permiso | Qué puede hacer la clave |
|---|---|
| `<part>:read` | Leer esa parte de tu registro |
| `<part>:write` | Leerla, añadir datos y cambiarlos |
| `<part>:delete` | Eliminar datos de ella |

Estas son las partes, con las palabras que usa la página:

| Parte de tu registro | En un permiso | Permisos que tiene |
|---|---|---|
| Personas y árbol familiar | `people` | lectura, escritura, eliminación |
| Citas y reuniones | `calendar` | lectura, escritura, eliminación |
| Recuerdos | `memories` | lectura, escritura, eliminación |
| Notas | `notes` | lectura, escritura, eliminación |
| Listas de compras | `shopping` | lectura, escritura, eliminación |
| Lo que registras | `readings` | lectura, escritura |
| Medicamentos | `medications` | lectura, escritura |
| Hitos de un niño | `milestones` | lectura, escritura |
| Tu cuenta | `account` | lectura: tu nombre, tu plan y tu idioma |

No se puede llegar a nada más. Para tu diario, tus fotos, tus conversaciones y lo que otras personas comparten contigo no existe ningún permiso.

**Eliminar nunca se da por incluido.** El permiso de escritura no incluye eliminar, y los permisos para eliminar están aparte en la pantalla,
desactivados hasta que marcas uno. Una clave que tiene uno elimina de inmediato, sin volver a preguntarte. Los permisos de una clave nunca crecen después
de crearla: cuando necesites más, crea una clave nueva y elimina la anterior. Ninguna clave puede tener nunca un permiso de administración.

## ¿Cuánto dura una clave? \{#how-long-does-a-token-last}

Eliges **30 días, 90 días o un año**. Para una clave que solo lee existe también **Nunca**. LifeWell te escribe una semana antes de que caduque una clave.
Después de esa fecha, la clave ya no funciona y las solicitudes hechas con ella responden `401`.

## ¿Cómo reemplazo o elimino una clave? \{#how-do-i-replace-or-revoke-a-token}

- **Reemplazar** crea una clave nueva con el mismo nombre y los mismos permisos. La anterior sigue funcionando durante 24 horas, aunque nunca más allá de
  su propio último día, para que tengas tiempo de cambiarla en tu script. La nueva caduca a los 90 días, sin importar lo que durara la anterior; una clave que nunca caduca se reemplaza por otra que nunca caduca.
- **Eliminar** detiene una clave de inmediato. La siguiente solicitud hecha con ella responde `401`. Púlsalo dos veces para confirmar; no hay cuadro de
  diálogo.

Al eliminar tu cuenta de LifeWell terminan con ella todas las claves, aplicaciones conectadas, webhooks y calendarios compartidos.

## ¿Cómo se conecta una aplicación sin una clave? \{#how-does-an-app-connect-without-a-token}

Mediante OAuth 2.1, el mismo inicio de sesión que usa un asistente de IA. La aplicación te lleva a la página de conexión de LifeWell, en
`https://lifewellapp.com/oauth/consent`, que muestra:

- el nombre de la aplicación y la dirección a la que te devolverá;
- la cuenta de LifeWell que conectarás;
- qué puede ver, qué puede añadir y cambiar, y qué puede eliminar, cada cosa con su propia casilla. Lo que puede ver viene marcado al abrirse la página;
  las otras dos, no;
- un nombre que le pones tú a la conexión, para distinguir fácilmente dos conexiones;
- **Permitir** y **Denegar**, uno al lado del otro.

Con la verificación en dos pasos activada, conectar una aplicación pide un código. La única excepción es un navegador que le pediste a LifeWell que
recordara, mientras la aplicación solo pueda leer. La aplicación aparece después en **Ajustes → Otras aplicaciones → Aplicaciones conectadas**, donde
puedes desconectarla. Al desconectarla pierde el acceso en la siguiente solicitud, no cuando habría terminado su sesión. Una aplicación que le pide a la
API eliminar algo recibe un enlace, no una eliminación: no se elimina nada hasta que lo confirmas en LifeWell. Más sobre la página de conexión en
[Asistentes de IA (MCP)](./mcp.md#what-does-the-consent-page-ask).

## ¿Cuáles son los límites de solicitudes? \{#what-are-the-rate-limits}

Cada clave y cada aplicación conectada puede enviar 120 solicitudes por minuto. Además, toda tu cuenta tiene un total diario que depende de tu plan (5000
al día en Free, 50 000 en Pro y Family) y que comparten todas tus claves y aplicaciones, así que crear más claves nunca lo aumenta. **Lo que permite tu
plan**, en Ajustes → Otras aplicaciones, muestra el total de tu plan. Cada respuesta a una clave o una aplicación válida lleva:

| Encabezado | Significado |
|---|---|
| `RateLimit-Limit` | Solicitudes permitidas en el período actual |
| `RateLimit-Remaining` | Solicitudes restantes |
| `RateLimit-Reset` | Segundos hasta el siguiente período |

Al superar el límite, la API responde `429` con `Retry-After`. Espera ese número de segundos antes de volver a intentarlo.

Si envías muchas solicitudes simultáneas, el alojamiento puede responder `546` antes de que LifeWell las reciba. Envíalas una detrás de otra o en grupos pequeños y, si recibes `546`, reintenta tras un segundo.

## ¿Cómo es un error? \{#what-does-an-error-look-like}

Todos los errores, de cualquier ruta, tienen la misma forma:

```json
{
  "error": {
    "code": "scope_required",
    "message": "This credential needs the people:write permission.",
    "details": { "scope": "people:write" },
    "correlation_id": "…"
  }
}
```

Programa según `code`; `message` es para personas y su redacción puede cambiar. Cita el `correlation_id` si nos escribes por un `500`: con él encontramos
esa solicitud, y nada más.

| Estado | `code` | Suele significar |
|---|---|---|
| `400` | `invalid_request` | Un campo, un filtro o el cuerpo no es válido; `details` suele decir cuál |
| `401` | `invalid_token` | Falta la clave, es incorrecta, se eliminó o caducó |
| `403` | `scope_required` | A la clave le falta un permiso que la solicitud necesita; `details` lo nombra |
| `404` | `not_found` | No hay nada con ese id en tu registro, y eso incluye todo lo que es de otra persona |
| `405` | `method_not_allowed` | Esa parte de tu registro no admite este tipo de solicitud |
| `409` | `conflict` | Ya está ahí, o una de las reglas de LifeWell lo rechaza; `message` dice cuál de las dos cosas |
| `413` | `payload_too_large` | El cuerpo supera los 64 KB |
| `429` | `rate_limited` | Se alcanzó el límite de solicitudes; consulta `Retry-After` |
| `500` | `internal` | Algo falló de nuestro lado |
