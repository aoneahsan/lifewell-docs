---
title: "Eliminar tu registro de LifeWell o una sola área"
description: "Elimina toda tu cuenta, o una de las siete áreas y conserva las demás. Qué quita cada opción, qué se conserva a propósito y a qué no llega."
keywords: [eliminar cuenta de lifewell, eliminar mis datos, eliminación de datos rgpd, eliminación de cuenta]
topics: [your-data, privacy]
sidebar_position: 2
sidebar_label: "Eliminar tu registro"
---

# Eliminar tu registro \{#delete-your-record}

`/settings` → **Tus datos**. En esa pantalla, exportar está encima de eliminar, en ese orden y a propósito.

## Eliminar tu cuenta \{#delete-your-account}

Todo el registro y la cuenta que hay detrás.

El recorrido es: **Tus datos** → **Exportar una copia** → **Eliminar cuenta** → escribe `DELETE` para confirmar → la sesión se cierra
de inmediato y el registro ya no existe. Un correo a tu dirección dice que la cuenta se eliminó.

Si pagas un plan, termina junto con la cuenta y no se cobra nada más. Un plan Family termina para todas las personas que ocupan una
plaza.

No queda un archivo recuperable en la cuenta activa. Las copias de seguridad manuales cifradas pueden conservar datos anteriores hasta su rotación, como explica la página de privacidad. La aplicación envía la solicitud al servicio de eliminación de cuentas con tu sesión iniciada; no te pide que escribas ningún identificador de cuenta. Si no puedes iniciar sesión, la página pública [`/delete-account`](https://lifewellapp.com/delete-account) explica cómo pedir ayuda.

## Eliminar un área \{#delete-one-area}

Quita todo lo que hay en Salud, o en Recuerdos, y conserva lo demás. Está en `/settings` → **Tus datos** → *Eliminar una sola área* →
**Elegir**.

- Se ejecuta en **una transacción**. O se confirman juntas todas las tablas, o ninguna. Un área eliminada a medias, sin constancia de dónde se detuvo, es peor que cualquiera de los dos resultados.
- **Te dice cuánto se eliminó:** un solo número, con todos los registros quitados.
- Escribe una línea en el historial de tu propia cuenta, en *Áreas que eliminaste*, para que la eliminación sea algo que ocurrió y no
  una ausencia que notas más tarde.
- Tienes que **escribir las palabras** que te muestra el cuadro, `DELETE HEALTH` o `DELETE MEMORIES`, y el servidor las comprueba igual
  que el cuadro. Una confirmación que solo existe en la pantalla es una cortesía; esto es un límite.

### Qué se lleva cada área \{#what-each-area-takes-with-it}

| Área | Qué se elimina |
|---|---|
| **Familia y trabajo** | Tus personas y tus árboles, tus mensajes, tus publicaciones y respuestas, tus solicitudes de sangre, tu ficha de donante y tu ficha profesional, y el historial de ubicaciones que guarda tu cuenta |
| **Recuerdos** | Tu biblioteca, tus recuerdos y las páginas del álbum de recortes, y las notas con sus carpetas. Los archivos se quedan en tu Drive |
| **Día a día** | El calendario y las citas |
| **Compartir** | Todos los enlaces, todas las respuestas, todas las conexiones y los comentarios sobre lo que se compartió |
| **Salud** | Seguimientos, medicamentos y dosis, afecciones y episodios, comidas y listas de compras, y ejercicio |
| **Mente** | El diario, el estado de ánimo, el sueño y la energía, las sesiones guiadas que conservaste y las pausas de escritorio |
| **Etapas de la vida** | Los días del ciclo y la temperatura basal, y el registro, el crecimiento y los hitos de cada niño |

Una grabación de **Cuéntalo** se elimina con cada una de las áreas donde dejó un registro, el sonido y las palabras a la vez.

### Una eliminación en cadena que debes conocer \{#one-cascade-worth-knowing-about}

Eliminar **Familia y trabajo** también quita las etiquetas que dicen quién aparece en una foto, porque una etiqueta apunta a una
persona que ya no existirá. Las fotos se quedan. Esas filas están en el número que se te muestra, en lugar de desaparecer de un área
que no elegiste.

### Familia y trabajo, y Compartir, se eliminan por separado \{#people-and-sharing-are-deleted-separately}

Eliminar **Familia y trabajo** no toca lo que compartes. Eliminar **Compartir** revoca todos los enlaces, termina todas las conexiones
y elimina todas las respuestas que te esperan, y tus personas se quedan donde están. Limpiar una lista de contactos nunca debería
terminar en silencio lo que tu médico puede leer. Consulta [Compartir](../domains/sharing.md).

### Lo que se conserva deliberadamente al eliminar un área \{#what-deleting-an-area-deliberately-keeps}

| Se conserva | Motivo |
|---|---|
| Notificaciones | El historial de entregas abarca todas las áreas. Eliminar Salud no debe eliminar en silencio un aviso sobre algo compartido |
| Tu clave de proveedor de IA | Es una credencial de la cuenta, no contenido de un área |
| Tu conexión con Google Drive | Es una credencial activa y una conexión externa. Desconectarla es una acción aparte, en Ajustes |
| El plan que pagas | Es de la cuenta, con tarjeta o a través de Google Play. Eliminarlo te dejaría sin un derecho que pagaste |
| La medición de uso de IA | Pertenece a la cuenta y se utiliza para calcular el límite |
| Una grabación de Cuéntalo que no llegó a ser un registro | No pertenece a ninguna área. Se queda hasta que la elimines, en *Tus grabaciones*, en la página Cuéntalo, `/voice` |
| Una conversación en sí | Pertenece a todas las personas que participan en ella. Tus mensajes se van con **Familia y trabajo**, y la conversación se queda para quien siga en ella |

## Ocultar no es eliminar \{#hiding-is-not-deleting}

[Desactivar un área](../domains/overview.md#switching-an-area-off) conserva todas sus filas. Eliminarla no conserva ninguna. Son dos controles en dos lugares justo por esa razón.

## A qué no llega la eliminación \{#what-deletion-does-not-reach}

- **Archivos en tu propio Google Drive.** LifeWell guarda una referencia. Al eliminar tu registro se elimina la referencia. Los archivos están en tu Drive, y allí puedes eliminarlos tú. Consulta
  [Dónde vive tu registro](./where-it-lives.md).
- **Lo que alguien ya vio.** Una página que estaba abierta siguió abierta, y una captura de pantalla es una captura de pantalla. Los
  mensajes y las publicaciones que escribiste sí se eliminan.
- **Las copias de seguridad cifradas, hasta su rotación.** Se hacen como copias completas y no se pueden editar por partes.
- **Las líneas de auditoría administrativa sobre tu cuenta.** Un historial que puede eliminar quien actúa no es un historial; esas líneas
  duran más que la cuenta que describen, y nombran una acción, no tu registro.
