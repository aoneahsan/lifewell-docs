---
title: Preguntas frecuentes
description: Respuestas sobre costo, privacidad, exportación, uso sin conexión y los límites de LifeWell antes de confiarle los datos de tu vida.
keywords: [preguntas frecuentes de lifewell, lifewell gratis, privacidad de lifewell, exportar datos, eliminar cuenta, plazas familiares, permiso de contactos, favoritos]
topics: [faq]
sidebar_position: 10
---

# Preguntas frecuentes \{#questions-people-ask}

## ¿Es una aplicación de salud? \{#is-it-a-health-app}

No. LifeWell reúne a las personas y los momentos de tu vida en un solo lugar. Empiezas por ti, añades a quienes te importan y
conservas lo que sabes de esas personas y los momentos que comparten. Todo lo demás que guarda LifeWell está ahí para
ayudar a que tu vida vaya bien. Tiene [siete áreas](./domains/overview.md): personas, recuerdos, día a día y compartir, con
salud, mente y etapas de la vida alrededor, y **tú** en el centro. La salud es una de ellas. No es el sentido de la
aplicación.

Presentarla como una aplicación de seguimiento de la salud da una idea equivocada del producto.

## ¿Cuánto cuesta? \{#what-does-it-cost}

Hay un plan Free y dos de pago en dólares estadounidenses: Pro cuesta $9.99 al mes o $99.90 al año; Family cuesta $8.99 por plaza al mes o $89.90 por plaza al año, con un mínimo de tres plazas. Los pagos con tarjeta se procesan en Polar, que cobra como revendedor y te envía las facturas. Cuando las suscripciones están disponibles en la aplicación, Google Play procesa la compra en tu moneda. Consulta la comparación completa en [Planes](./plans.md).

**Exportar está en todos los planes, también en Free.** Un producto que guarda tu vida y te cobra por darte una copia tiene
un rehén.

## ¿Qué obtiene una persona con una plaza Family? \{#what-does-a-family-seat-give-the-person-who-holds-it}

Los límites del plan Family y ningún dato de quien paga. Una plaza no comparte registros, entradas, personas ni archivos en ninguna dirección. Quien paga solo ve que ocupas una plaza y desde qué fecha. Una plaza solo puede darse a alguien que ya tenga una conexión de familia con quien paga. Cualquiera de las dos partes puede
terminarla. Si termina el plan, terminan todas sus plazas; lo que exceda los límites de Free pasa a ser de solo lectura. Consulta [Plazas Family](./plans.md#family-seats).

## ¿Puedo obtener una copia de mis datos? \{#can-i-get-my-record-out}

Sí. Elige un intervalo de fechas y descarga los datos en JSON o CSV, o un resumen en PDF. Cada tabla tiene un máximo de 5000 filas por exportación. [La guía de formatos](./reference/export-format.md) explica qué contiene cada archivo.

Una copia que descargas se crea en la página que tienes abierta y no se guarda nada de ella en nuestros servidores. En Pro
y Family también puedes programar una. Esa la prepara LifeWell y la conserva siete días. Consulta
[Exportar una copia](./your-data/export.md#scheduled-exports).

## ¿Puedo eliminarlo todo? \{#can-i-delete-everything}

Puedes eliminar la cuenta activa desde **Ajustes → Tus datos** después de confirmar la acción. Las copias de seguridad manuales cifradas pueden conservar datos anteriores hasta su rotación. Si no puedes iniciar sesión, la página pública [`/delete-account`](https://lifewellapp.com/delete-account) explica cómo pedir ayuda. Consulta [Eliminar tu registro](./your-data/delete.md).

También puedes eliminar un área y conservar el resto, desde **Ajustes → Tus datos → Eliminar una sola área**. La aplicación
indica cuántos registros eliminó. Consulta [Eliminar un área](./your-data/delete.md#delete-one-area).

## ¿Funciona sin conexión? \{#does-it-work-offline}

LifeWell pausa la aplicación cuando se pierde la conexión. Si **Seguir trabajando sin conexión** está activado, puedes
seguir anotando agua, estado de ánimo, pasos, un día del ciclo o un episodio de una afección en este dispositivo hasta que
vuelva. Las páginas no se guardan para usarlas sin conexión. Consulta
[Sin conexión y sincronización](./concepts/offline-and-sync.md).

## ¿Dónde están mis fotos? \{#where-are-my-photos}

En **tu propio Google Drive**, con un permiso que solo alcanza los archivos creados por LifeWell. Guardamos una referencia al archivo, no el archivo. Consulta [Dónde vive tu registro](./your-data/where-it-lives.md).

## ¿Tiene cifrado de extremo a extremo? \{#is-it-end-to-end-encrypted}

No, y sería fácil dar a entender lo contrario. El proveedor de la base de datos cifra tu registro en tránsito y en reposo,
y esa base de datos puede leerlo. No se vende nada de él, y en el producto no hay ninguna red publicitaria.

## ¿Me insistirá para que registre cosas? \{#will-it-nag-me}

Solo hasta donde tú se lo pidas. Un medicamento te avisa en la bandeja de entrada de LifeWell si marcas su recordatorio, y
nunca con una notificación en el teléfono ni por correo. Una entrada del calendario con hora puede avisarte una hora antes,
en Android, si permites las notificaciones. Las pausas del escritorio están desactivadas hasta que las actives, y el
registro de agua no programa recordatorios para beber. Consulta [Recordatorios](./features/reminders.md).

No hay rachas, puntuaciones ni clasificaciones. Los **Logros** cuentan lo que hay en tu propio registro, y un interruptor
los oculta. El resumen semanal del domingo está desactivado hasta que lo actives, y no dice cómo te fue en la semana. Un
registro con huecos sigue siendo un registro.

## ¿Hay una aplicación para iPhone? \{#is-there-an-iphone-app}

No. [iOS se retiró el 16 de julio de 2026](./platforms/ios.md) y volverá cuando exista una cuenta de Apple Developer. La aplicación web funciona en Safari y es la misma aplicación.

## ¿Hay una extensión de navegador? \{#is-there-a-browser-extension}

No. La extensión [nunca se publicó en una tienda de navegadores](./platforms/browser-extension.md), así que no hay nada que
instalar. La aplicación web se abre en cualquier navegador actual.

## ¿Por qué Android solicita acceso a mis contactos? \{#why-does-android-ask-about-my-contacts}

Porque pulsaste **Contactos** junto a un número de teléfono, y solo entonces. Android pide leer y cambiar los contactos en un
mismo permiso. LifeWell solo lee el contacto que eliges, su nombre y sus números; conserva únicamente el número que
seleccionas y nunca añade, cambia ni elimina un contacto. Tu agenda nunca se sube, nunca se recorre y nunca se guarda. Si rechazas el permiso, puedes escribir el número. Consulta [Privacidad y seguridad](./concepts/privacy-and-security.md#permissions).

## ¿Quién puede ver la foto del documento de identidad de otra persona? \{#who-can-see-a-picture-of-somebody-elses-identity-card}

Solo los administradores de LifeWell pueden abrirla para una comprobación, y cada acceso queda registrado. Tú puedes ver que la imagen está guardada, su tamaño y su fecha, pero no la imagen misma. Nunca se muestra a esa persona, a ninguna conexión ni en ningún enlace compartido. Se guarda cifrada en LifeWell, no en tu
Google Drive, hasta que la elimines, elimines a esa persona o elimines tu cuenta. Consulta [Personas](./domains/people.md#identity-card-pictures).

## ¿Cómo dejo mis páginas habituales arriba del menú? \{#how-do-i-keep-the-pages-i-use-at-the-top-of-the-menu}

Pulsa la estrella de la barra superior. La página queda en **Favoritos**, al principio del menú. Caben hasta 12, se guardan
en tu cuenta y, antes de quitar una, se te pregunta. **Todas las páginas**, al pie del menú, muestra cada página con una
estrella al lado.

## ¿Dónde puedo cerrar sesión? \{#where-is-sign-out}

En el menú del teléfono, bajo tu nombre; en una computadora, al pie de la barra lateral; en tu perfil; y como primera opción
de Ajustes → Seguridad.

## ¿Quién puede ver lo que registro? \{#who-can-see-what-i-record}

Nadie, salvo que [lo compartas](./domains/sharing.md). Un enlace puede llevar un seguimiento, tus medicamentos o un árbol, y
nada más: no hay forma de incluir en él tu diario, tus recuerdos, tus notas ni tu ubicación. Quien tiene una conexión
contigo ve las partes para las que le diste [un nivel](./domains/sharing.md#a-level-for-a-connected-person), y ninguna otra.

Un administrador tampoco puede leer tu registro: la lista de cuentas solo devuelve las columnas permitidas, y ninguna contiene
datos de salud.

## ¿Quién crea LifeWell? \{#who-builds-it}

El equipo de LifeWell. Dice sin rodeos lo que la aplicación no puede hacer, y de eso trata casi toda esta página. Consulta
[Quién crea LifeWell](./about/the-developer.md).

## Algo no funciona \{#something-is-wrong}

Escríbenos desde [`/contact`](https://lifewellapp.com/contact) o [`/support`](https://lifewellapp.com/support).
