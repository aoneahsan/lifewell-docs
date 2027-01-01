---
title: Formato de los archivos de exportación
description: "Qué hay en una exportación de LifeWell, campo por campo y tabla por tabla: el encabezado JSON, el CSV, lo que omite el PDF y lo que nunca se incluye."
keywords: [formato de exportación de lifewell, esquema json exportado, exportación csv, importar datos de lifewell, portabilidad de datos]
topics: [reference, export, your-data]
sidebar_position: 1
---

# Formato de los archivos de exportación \{#the-export-file-format}

Esta página describe el archivo que genera [Exportar una copia](../your-data/export.md), para que otra aplicación pueda leerlo sin adivinar.

No es un formato de LifeWell. JSON es JSON, y el archivo comprimido es un ZIP corriente con archivos CSV corrientes.

## Los tres archivos \{#the-three-files}

| Formato | Nombre del archivo | Tipo de archivo | Alcance |
|---|---|---|---|
| JSON | `lifewell-export-<YYYY-MM-DD>.json` | `application/json` | El intervalo elegido; 5000 filas por tabla |
| CSV | `lifewell-export-<YYYY-MM-DD>.zip` | `application/zip` | El intervalo elegido; 5000 filas por tabla |
| PDF | `lifewell-export-<YYYY-MM-DD>.pdf` | `application/pdf` | Un resumen; consulta más abajo |

La fecha corresponde a tu día local, no al del servidor. El nombre mantiene caracteres ASCII y la misma estructura en todos los idiomas para que puedas encontrarlo en la carpeta de descargas.

Una [copia programada](../your-data/export.md#scheduled-exports) siempre es JSON, y es el mismo documento. Se crea en nuestro lado y no en
tu dispositivo, así que el día de su nombre es el día en UTC.

## El documento JSON \{#the-json-document}

Es un objeto con un encabezado breve y una clave por tabla. Cada clave contiene una lista de filas.

```json
{
  "exportedAt": "2026-12-26T11:04:22Z",
  "schema": 1,
  "range": { "from": "2026-01-01", "to": "2026-12-26" },
  "rowCap": 5000,
  "truncated": ["metric_entries"],
  "profile": { "id": "…", "display_name": "…" },
  "conditions": [],
  "medications": [ { "…": "…" } ]
}
```

| Campo del encabezado | Tipo | Significado |
|---|---|---|
| `exportedAt` | Cadena ISO 8601 en UTC | Momento de creación del archivo |
| `schema` | Número | Versión del formato; actualmente **1** |
| `range.from` / `range.to` | Fecha ISO | El intervalo que elegiste. Un extremo abierto aparece como `1900-01-01` o `9999-12-31`, y **Todos los registros** tiene los dos |
| `rowCap` | Número | Máximo aplicado por tabla: **5000** |
| `truncated` | Lista de nombres de tablas | Las tablas que llegaron al máximo. Si está vacía, no se recortó nada |
| `profile` | Objeto o `null` | Tu fila de perfil completa, en vez de una lista de una fila |

Tres cosas que vale la pena saber antes de escribir un lector:

- **Una tabla sin filas se representa como lista vacía, no como clave ausente.** `"meals": []` es una respuesta; si faltara la clave `meals`, quedaría una pregunta.
- **`truncated` es la única señal de que un archivo es parcial.** Léelo antes de concluir que alguien no tiene más historial.
- **El JSON usa sangría de dos espacios.** Está hecho para abrirlo y buscar dentro, y una sola línea de ocho
  megabytes no es algo que un editor de texto abra con gusto.

## El archivo CSV \{#the-csv-archive}

Un ZIP con **un `.csv` por tabla**, llamado `<table>.csv`. Las columnas son las de la propia tabla. No hay un archivo de encabezado: una tabla con
5000 filas es una que llegó al máximo.

| Detalle | Valor |
|---|---|
| Finales de línea | CRLF según RFC 4180 |
| Codificación | UTF-8 **con marca de orden de bytes** |
| Entrecomillado | RFC 4180: comillas duplicadas; los campos con `"`, `,`, CR o LF van entre comillas |
| Celda vacía | `null` y `undefined` se convierten en celda vacía |
| Valores anidados | Se conservan como JSON dentro de una celda, sin distribuirse entre filas |

Dos decisiones deliberadas que podrían parecer errores:

- **Una tabla sin filas también tiene su archivo**, con `id` como único encabezado. Un archivo que falta no se distingue de una exportación fallida;
  un encabezado solo demuestra que la tabla se tuvo en cuenta.
- **Una celda cuyo texto empieza por `=`, `+`, `-`, `@`, una tabulación o un retorno de carro lleva delante un apóstrofo.** Las hojas de cálculo
  tratan esos caracteres como el comienzo de una fórmula. Lo que hay en el archivo lo escribiste tú, así que esto no te protege de un desconocido:
  protege a quien se lo entregues, que a menudo es un médico. Quita el apóstrofo inicial si vas a procesar el archivo en lugar de abrirlo.

La marca de orden de bytes permite que Excel en Windows reconozca UTF-8. Sin ella, puede interpretar los nombres con acentos usando otra codificación y mostrarlos mal.

## Todas las tablas del archivo \{#every-table-in-the-file}

Setenta y dos tablas, agrupadas y nombradas como en la página de exportación. En el archivo JSON, tu perfil está en `profile` y no en `profiles`.

- **Período:** las filas *con fecha* respetan el intervalo que elegiste. Las *permanentes* siempre se incluyen, porque una dosis sin su medicamento
  parece una pérdida de datos.
- **En el PDF:** *Listado completo* imprime las filas. *Solo cantidad* imprime cuántas hay, y no las filas. *No aparece* significa exactamente eso.

Algunas columnas quedan fuera de su tabla: la huella que LifeWell guarda de la dirección de un enlace para compartir, las fotos de un documento de
identidad, la cuenta de alguien a quien invitaste, los números propios del proveedor de pagos para una suscripción con tarjeta y qué persona de
nuestro equipo decidió algo. `voice_notes` contiene las palabras de una grabación; la grabación en sí se queda en tu cuenta.

### Salud \{#health}

| Tabla | Qué guarda | Período | En el PDF |
|---|---|---|---|
| `conditions` | Afecciones | Permanente | Listado completo |
| `condition_episodes` | Episodios | Con fecha | Listado completo |
| `medications` | Medicamentos | Permanente | Listado completo |
| `medication_doses` | Dosis de medicamentos | Con fecha | Solo cantidad |
| `metric_entries` | Mediciones de los seguimientos | Con fecha | Solo cantidad |
| `user_metric_settings` | Ajustes de los seguimientos | Permanente | Listado completo |
| `metric_definitions` | Tipos de seguimiento | Permanente | Listado completo |
| `meals` | Comidas | Con fecha | Solo cantidad |
| `saved_meals` | Comidas guardadas | Permanente | No aparece |
| `saved_meal_items` | Alimentos guardados | Permanente | No aparece |
| `eating_windows` | Períodos de ayuno | Permanente | Listado completo |
| `shopping_lists` | Listas de compras | Permanente | No aparece |
| `shopping_list_items` | Artículos de la lista de compras | Permanente | No aparece |
| `movement_sessions` | Sesiones de ejercicio | Con fecha | Solo cantidad |
| `wellness_breaks` | Pausas de bienestar | Con fecha | No aparece |
| `wellness_nudges` | Avisos de bienestar | Permanente | No aparece |

### Mente \{#mind}

| Tabla | Qué guarda | Período | En el PDF |
|---|---|---|---|
| `journal_entries` | Entradas del diario | Con fecha | No aparece |
| `mind_sessions` | Sesiones guiadas | Con fecha | Solo cantidad |

### Etapas de la vida \{#life-stages}

| Tabla | Qué guarda | Período | En el PDF |
|---|---|---|---|
| `cycle_days` | Días del ciclo | Con fecha | Solo cantidad |
| `babies` | Niñas y niños | Permanente | Listado completo |
| `baby_growth` | Mediciones de crecimiento | Permanente | Listado completo |
| `baby_logs` | Registros del bebé | Con fecha | Solo cantidad |
| `baby_milestones` | Hitos | Permanente | Listado completo |

### Familia y trabajo \{#people}

| Tabla | Qué guarda | Período | En el PDF |
|---|---|---|---|
| `people` | Personas | Permanente | Listado completo |
| `person_edges` | Relaciones | Permanente | No aparece |
| `connections` | Conexiones | Permanente | Listado completo |
| `connection_prefs` | Ajustes de conexiones | Permanente | No aparece |
| `share_links` | Enlaces para compartir | Permanente | Listado completo |
| `share_submissions` | Envíos mediante un enlace compartido | Permanente | No aparece |
| `connection_grants` | Quién puede ver cada cosa | Permanente | No aparece |
| `access_comments` | Comentarios que escribiste | Permanente | No aparece |
| `community_members` | Grupos a los que te uniste | Permanente | No aparece |
| `posts` | Publicaciones de la comunidad | Permanente | Listado completo |
| `post_replies` | Respuestas de la comunidad | Permanente | No aparece |
| `blocks` | Personas que bloqueaste | Permanente | No aparece |
| `chats` | Conversaciones | Permanente | No aparece |
| `chat_members` | Participantes de cada conversación | Permanente | No aparece |
| `messages` | Mensajes que enviaste | Permanente | No aparece |
| `message_hides` | Mensajes que ocultaste | Permanente | No aparece |
| `professionals` | Tu perfil profesional | Permanente | Listado completo |
| `professional_claims` | Lo que nos contaste de ti | Permanente | No aparece |
| `professional_slots` | Horarios que ofreciste | Permanente | No aparece |
| `professional_verifications` | Comprobaciones del registro profesional | Permanente | No aparece |
| `blood_donor_profiles` | Tu perfil de donante de sangre | Permanente | Listado completo |
| `blood_requests` | Solicitudes de sangre que enviaste | Permanente | Listado completo |

### Recuerdos \{#memories}

| Tabla | Qué guarda | Período | En el PDF |
|---|---|---|---|
| `memories` | Recuerdos | Permanente | No aparece |
| `scrapbook_items` | Elementos del álbum de recortes | Permanente | No aparece |
| `media_files` | Archivos multimedia | Permanente | Solo cantidad |
| `media_albums` | Álbumes | Permanente | Listado completo |
| `media_people` | Personas en una foto | Permanente | No aparece |
| `tags` | Etiquetas | Permanente | Listado completo |
| `taggables` | Elementos etiquetados | Permanente | No aparece |

### Día a día \{#everyday}

| Tabla | Qué guarda | Período | En el PDF |
|---|---|---|---|
| `notes` | Notas | Permanente | No aparece |
| `voice_notes` | Notas de voz | Permanente | No aparece |
| `note_folders` | Carpetas de notas | Permanente | No aparece |
| `location_points` | Lugares guardados | Permanente | Solo cantidad |
| `location_settings` | Ajustes de ubicación | Permanente | Listado completo |
| `events` | Calendario | Con fecha | Listado completo |
| `event_checklist_items` | Notas de citas | Permanente | No aparece |
| `reminder_schedules` | Recordatorios | Permanente | Listado completo |

### Tu perfil y ajustes \{#your-account}

| Tabla | Qué guarda | Período | En el PDF |
|---|---|---|---|
| `profiles` | Tu perfil | Permanente | Listado completo |
| `notifications` | Mensajes que recibiste | Con fecha | No aparece |
| `export_runs` | Exportaciones anteriores | Permanente | No aparece |
| `export_schedules` | Exportaciones programadas | Permanente | No aparece |
| `plan_grant_requests` | Solicitudes de planes | Permanente | No aparece |
| `user_activity_days` | Totales de actividad diaria | Permanente | No aparece |
| `campaign_attributions` | Cómo llegaste al registro | Permanente | No aparece |
| `billing_subscriptions` | Suscripción con tarjeta | Permanente | No aparece |
| `referrals` | Personas que invitaste | Permanente | No aparece |
| `referral_rewards` | Recompensas por tus invitaciones | Permanente | No aparece |
| `account_audit` | Cambios en tu cuenta | Con fecha | No aparece |
| `national_ids` | Documento nacional de identidad | Permanente | No aparece |

## Qué omite cada formato \{#what-each-format-leaves-out}

**JSON y CSV contienen todas las tablas de arriba para el intervalo que elegiste.** Las filas con fecha fuera de él se omiten, y una tabla se detiene
en 5000 filas. Ninguno de los dos archivos se puede subir para restaurar una cuenta de LifeWell.

**El PDF es un resumen, y ese es su sentido.** Un PDF es un documento que la gente imprime, entrega en una recepción y deja sobre una mesa. Por eso
lleva lo que un profesional de la salud lee de verdad, en el idioma y las unidades con que usas LifeWell:

- **Listado completo:** lo que guardas una vez y vuelves a consultar. Son las afecciones y sus episodios, los medicamentos, los tipos y ajustes de los seguimientos, los períodos de ayuno, las niñas y los niños, las mediciones de crecimiento, los hitos, las personas, las conexiones, los enlaces para compartir, las publicaciones de la comunidad, tu perfil profesional, tu perfil de donante de sangre, las solicitudes de sangre que enviaste, los álbumes, las etiquetas, los ajustes de ubicación, el calendario, los recordatorios y tu perfil. Una tabla imprime como máximo **60 filas** y luego dice que hay más.
- **Solo cantidad:** lo que crece cada día. Son las mediciones de los seguimientos, las dosis de medicamentos, las comidas, las sesiones de ejercicio,
  los días del ciclo, los registros del bebé, las sesiones guiadas, los archivos multimedia y los lugares guardados. Cuarenta filas de cuatro mil son
  una muestra, y una muestra en un documento que se titula *tu registro* engaña a la única persona para la que existe.
- **No aparece en el PDF:** el diario, los recuerdos, las notas, los elementos del álbum de recortes, los mensajes, las respuestas de la comunidad y todo
  lo demás que alguien escribió para sí.

:::warning[El diario nunca aparece en el PDF, y eso no es una preferencia]
Todo lo demás en esta página es una decisión sobre lo que resulta útil. El diario es lo único de LifeWell que no debe salir en una hoja de papel que
alguien deja sobre una mesa. Está en el JSON y en el CSV, que son archivos que abres tú.
:::

## Qué no contiene ningún formato \{#what-no-format-ever-contains}

Ocho cosas, y el motivo de cada una.

| Elemento ausente | Motivo |
|---|---|
| **Los archivos de fotos y videos** | Están en tu propio Google Drive, no en nuestros servidores. El archivo lleva cada descripción, fecha, álbum y un enlace |
| **Datos que otra persona compartió contigo** | El registro de otra persona es suyo. Puedes verlo mientras te lo permita; no puedes llevarte una copia |
| **Datos que eliminaste** | El archivo es una copia de tu registro tal como está. Las copias de seguridad cifradas anteriores se guardan aparte y no se incluyen |
| **Nuestros registros operativos** | Horas de inicio de sesión, tipos de dispositivo, informes de fallos y contadores de límites de uso. Tratan del servicio y no de tu vida. Aun así puedes pedirlos: la [política de privacidad](https://lifewellapp.com/privacy) dice cómo |
| **Una contraseña** | No hay ninguna. Inicias sesión con Google |
| **La dirección de un enlace para compartir** | Quien la tenga puede abrir lo que compartiste. El archivo dice qué enlaces creaste, qué muestra cada uno y cuándo se abrió por última vez |
| **Tu clave personal de IA** | Se guarda cifrada, y una credencial activa no debe estar en un archivo que dejas en una carpeta de descargas |
| **Cuánto has usado la IA** | El contador mensual mide el uso de un servicio. No forma parte de tu registro |

Algunas cosas más se quedan fuera. La mayoría son una credencial, o son de otra persona.

| Tabla excluida | Motivo |
|---|---|
| Tus claves de acceso, aplicaciones conectadas, direcciones de webhooks, calendarios compartidos, códigos de recuperación y navegadores recordados | Cada uno es una forma de entrar en tu registro. Los gestionas en **Ajustes** |
| Tu conexión de Google Drive | Contiene un token de actualización activo |
| Una compra en Google Play | Contiene un token de compra que Google aceptaría. El plan que te dio está en tu perfil |
| Las demás personas de un plan Family | Son las cuentas de otras personas |
| Los datos de contacto de un donante de sangre | Se dan una vez, a una sola persona, y el donante puede retirarlos. Una fila en un archivo no es ninguna de las dos cosas |
| Las fotos de un documento de identidad que añadiste de otra persona | Se guardan para una comprobación de los administradores de LifeWell, y la aplicación tampoco te las vuelve a mostrar a ti |
| Los reportes que hiciste sobre una publicación | Nadie puede volver a leerlos, ni siquiera tú. Una cola de moderación que se filtra por una descarga es la misma filtración con un paso más |
| Los avisos que cerraste | Dicen qué anuncio cerraste, y no contienen nada que hayas escrito |

La lista de planes, los grupos de la comunidad y la base de datos de alimentos son iguales para todo el mundo, así que tampoco están en el archivo.

## Volver a leer los datos \{#reading-it-back}

No hay importación. Nada en LifeWell vuelve a leer uno de estos archivos.

El formato está documentado para que **otra cosa** pueda leerlo: un script, una hoja de cálculo, otra aplicación, o tú dentro de cinco años con un editor
de texto. Dos propiedades lo hacen práctico, y las dos son a propósito:

1. Cada identificador del archivo es el nombre que le da la propia base de datos, así que una tabla o una columna significa lo mismo en el JSON, en el
   CSV y en esta página.
2. El encabezado del JSON nombra sus propios límites. Un archivo parcial dice que es parcial.

## Cuando cambie esta página \{#when-this-page-changes}

Cuando LifeWell tiene una tabla nueva, una prueba de la aplicación falla hasta que esa tabla está en el archivo o aparece nombrada con el motivo por el
que no está. Esta página se actualiza a mano; se comparó con la aplicación por última vez el 26 de diciembre de 2026.

Si escribes un lector, guíate por `schema`. Hoy vale `1`, y aumentará antes de que algo de la estructura de arriba cambie de significado.
