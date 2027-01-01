---
slug: documentation-rewritten-for-3-0-0
title: La documentación estaba mal, así que la reescribimos
authors:
  - name: "El equipo de LifeWell"
    title: "Las personas que crean y mantienen LifeWell"
    url: https://lifewellapp.com
    image_url: /img/icon-robin.svg
topics: [announcement, lifewell, docs, release]
description: "LifeWell 3.0.0 se rehízo sobre un backend nuevo. La documentación describía un producto que ya no existe, así que reescribimos cada página desde el código."
---

La versión anterior de este sitio describía una aplicación para iOS que ya se había retirado, una extensión de navegador que
nunca se publicó, una base de datos que la aplicación ya no usa y unas herramientas de análisis que eran casi lo contrario de
las reales.

Nada de eso se escribió con mala intención. Se escribió, después el producto cambió y nadie volvió a revisarlo.

{/* truncate */}

## Qué estaba mal

Vale la pena nombrar tres afirmaciones, porque alguien las leyó y las creyó.

**`/feed` se describía como un muro social.** Es la página pública de las publicaciones recientes del blog.
LifeWell no tiene un muro social y nunca lo tuvo.

**De Firebase Analytics se decía que estaba prohibido y que se había reemplazado.** Google Analytics 4 *es* la propiedad de
análisis de Firebase (una sola propiedad, dos maneras de comunicarse con ella) y funciona junto a Amplitude, Clarity y Sentry,
no en su lugar. A quien quería saber qué envía la aplicación se le decía lo contrario de la verdad.

**De las actualizaciones inalámbricas se decía que “todavía no estaban integradas”.** Eso era correcto para la reescritura de
la versión 3.0.0. Ahora LifeWell integra paquetes firmados de Native Update en las instalaciones de Android compatibles. La
[página actual de Android](/platforms/android#over-the-air-updates) explica qué comprueba la aplicación y qué sigue necesitando
una compilación nativa.

Aparte de eso, sesenta y cinco páginas describían un modelo de datos por documentos que la reconstrucción sustituyó por
Postgres, treinta y cinco mencionaban una plataforma iOS que se retiró el 16 de julio de 2026, y una sección entera explicaba
cómo instalar y usar una extensión que nadie podía instalar.

## Qué hicimos al respecto

Eliminamos todas las páginas. Las nuevas se escribieron a partir del código: el formato de exportación, del registro de tablas
que lee el propio exportador; los límites de los planes, del registro de planes; el mínimo de Android, del archivo de
compilación; y lo que puede hacer un administrador, de las pantallas de administración que se derivan del código.

Cuando algo está construido a medias, la página dice qué mitad. Todos esos casos están reunidos en [Lo que no está construido, o no está activado](/about/changelog#not-built-yet).

Toda cifra que podía comprobarse se comprobó. La documentación anterior decía que el mínimo de Android era 7.0; la compilación
dice 28, que es Android 9.

## La regla que sigue ahora este sitio

**Una página solo puede describir lo que el producto hace de verdad.**

No lo que está a punto de hacer, no lo que dice la hoja de ruta y no lo que sonaría mejor. Si algo no está construido, la página
dice que no está construido, en lugar de *próximamente*. Si un control hace menos de lo que parece, la página lo dice junto al
control y no tres secciones más allá.

Es una norma más difícil de mantener de lo que parece, porque el fallo no está en mentir: está en escribir algo cierto y no
volver a revisarlo. Por eso las páginas que afirman algo sobre un comportamiento nombran ahora el lugar donde vive ese
comportamiento, y la página del formato de exportación se escribe a partir del mismo registro que lee la exportación.

## Adónde fueron las direcciones antiguas

Todo lo que estaba bajo `/docs/**` redirige ahora. La documentación pasó a la raíz del sitio, y por eso funciona
`/reference/export-format`, la dirección que la propia aplicación enlaza desde su pantalla de exportación.

Una página cuyo tema ya no existe redirige a la página que dice la verdad sobre él. Las instrucciones de la extensión llevan a
[Extensión de navegador](/platforms/browser-extension), que dice que nunca se publicó. Las páginas de iOS llevan a
[iOS](/platforms/ios), que da la fecha en que se retiró y la condición para que vuelva.
