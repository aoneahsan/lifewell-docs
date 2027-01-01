---
title: Dónde vive tu registro
description: "Tu registro vive en una base de datos Postgres; las fotos, en tu Google Drive; las grabaciones, en nuestro almacenamiento; lo pendiente, en tu dispositivo."
keywords: [lifewell sin conexión, almacenamiento en google drive, dónde se guardan mis datos, sincronización, postgres]
topics: [your-data, privacy, concepts]
sidebar_position: 3
---

# Dónde vive tu registro \{#where-your-record-lives}

Cuatro lugares, y cada uno guarda cosas distintas a propósito.

| Qué | Dónde | Quién puede leerlo |
|---|---|---|
| Todo lo que escribes | Una base de datos Postgres, alojada por Supabase en la región Asia-Pacífico (Singapur) | Tú y las personas con quienes [lo compartiste](../domains/sharing.md) |
| Fotos y archivos | **Tu propio Google Drive** | Tú, y una persona conectada a la que le diste un nivel para tus fotos |
| Las grabaciones de Cuéntalo, las copias programadas, las fotos de un documento de identidad y el comprobante que adjuntas de una transferencia | Nuestro propio servicio de almacenamiento, en privado | Tú, una grabación o una copia. Los administradores de LifeWell, un documento o un comprobante, para revisarlo |
| Las preferencias, la sesión, los borradores, las entradas rápidas en espera y los [puntos de ubicación](../features/maps.md#location-history), salvo que guardes una copia en tu cuenta | Tu dispositivo | Tú, en ese dispositivo |

Cuánto tiempo conserva cada cosa nuestro propio servicio de almacenamiento:

- **Una grabación de Cuéntalo** se queda hasta que la elimines.
- **Una copia programada** de tu registro se elimina siete días después de crearse.
- **Las fotos de tu propio documento de identidad** se eliminan cuando una persona lo revisó: de inmediato si se verifica, y 30 días
  después si no se acepta.
- **La foto del documento de otra persona** se queda hasta que la quites, o hasta que elimines a esa persona o tu cuenta.
- **El comprobante de una transferencia** se elimina cuando se concede o se rechaza el plan.

## Cuando se pierde la conexión \{#when-the-connection-drops}

Normalmente LifeWell escribe tu registro en su base de datos. Cuando se pierde la conexión, la aplicación bloquea la página actual hasta
que una solicitud real se completa. Mientras **Seguir trabajando sin conexión** está activado, en **Ajustes → Preferencias**, puedes elegir
seguir registrando agua, estado de ánimo, pasos, un día del ciclo o un episodio de una afección. Esos cambios se guardan en este
dispositivo y se envían al volver la conexión. Más en [Sin conexión y sincronización](../concepts/offline-and-sync.md).

Lo que eso significa en la práctica:

- Una entrada rápida pendiente no se ve en otro dispositivo hasta que el servidor la acepta.
- Los demás cambios y lecturas del servidor requieren conexión.
- El service worker no guarda páginas en caché, así que una pestaña cerrada no puede volver a abrir LifeWell sin conexión. La aplicación
  para Android se abre y muestra el mismo mensaje.

## Las fotos están en tu Drive, no en el nuestro \{#photos-are-in-your-drive-not-ours}

LifeWell solicita a Google un permiso que alcanza **solo los archivos creados por LifeWell**. No puede listar, leer ni modificar el resto de tu Drive. Es una restricción del permiso, no solo una promesa de nuestra parte.

Guardamos una referencia al archivo, no el archivo.

| Si… | Entonces… |
|---|---|
| Desconectas Drive | Las descripciones, las fechas y los recuerdos se quedan. A las imágenes no se puede llegar hasta que vuelvas a conectarlo |
| Eliminas un archivo en Drive | La imagen desaparece. LifeWell sigue sabiendo que había una |
| Exportas tu registro | Recibes las referencias y las descripciones, nunca las imágenes |
| Eliminas tu cuenta de LifeWell | Las referencias desaparecen. Los archivos se quedan en tu Drive, donde puedes eliminarlos tú |

Esto implica que tus fotos dependen de una cuenta de Google que controlas tú, en vez de un almacenamiento que controlamos nosotros. Es una elección deliberada.

## La base de datos y la protección entre cuentas \{#the-database-and-what-stops-another-account-reading-you}

Todas las tablas tienen activada la seguridad por filas, y cada lectura que hace la aplicación se ejecuta **con tu identidad**. En el
navegador no hay ninguna clave de servicio.

Cada consulta debe demostrar que te pertenecen los datos mediante sus propios filtros. Postgres filtra las listas según la seguridad por filas en vez de rechazar toda la consulta. Sin el filtro de propietario, una consulta puede devolver menos filas y parecer correcta aunque no lo sea.

Las reglas se prueban con filas que existen, porque una consulta que no devuelve ninguna fila cumple cualquier regla sin demostrar nada.

## Copias de seguridad \{#backups}

Esta base de datos no tiene recuperación a un momento concreto, y decir otra cosa sería la mentira fácil. Las copias se hacen a mano, se comprueban restaurándolas en una base temporal y comparando cantidades de filas, y se conservan fuera del proveedor que aloja los datos activos.

**Tu propia copia es la [exportación](./export.md)**. Está en todos los planes, también en Free, justo por esta razón. Un producto que guarda tu vida y te cobra por darte una copia tiene
un rehén.

## Otros datos que salen de tu dispositivo \{#what-else-leaves-your-device}

Las fotos van a donde las guarda tu propia cuenta de Google. Lo que envías a una función de IA va al proveedor que usa LifeWell, y
[los tres lugares que lo hacen](../concepts/privacy-and-security.md#what-goes-to-an-ai) se enumeran con lo que envía cada uno. Las
estadísticas de uso y los informes de errores van a los servicios que se nombran en [Integraciones](../reference/integrations.md), y
ninguno lleva el contenido de tu registro: un informe de error nombra la pantalla y el fallo, no lo que escribiste en ella.

Nada de tu registro se vende, y en el producto no hay ninguna red publicitaria.
