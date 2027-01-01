---
title: "Comprobar una licencia de marca blanca de LifeWell"
description: "Comprueba si una copia de LifeWell tiene licencia, con su clave o con el archivo de su sitio. Responde nuestro servicio de licencias, nunca la copia."
keywords: [verificar una licencia de lifewell, comprobar una licencia de marca blanca, archivo de licencia]
topics: [white-label]
sidebar_position: 5
last_update:
  date: 2026-12-26
  author: El equipo de LifeWell
sidebar_label: "Comprobar una licencia"
---

# Comprobar una licencia \{#verify-a-licence}

Cada copia de LifeWell con licencia tiene una clave y publica un archivo en
`/.well-known/lifewell-white-label-license.json` en su propio sitio. Puedes comprobar cualquiera de los dos
en la [página de verificación](https://lifewellapp.com/verify-license). La respuesta proviene de
nuestro servicio de licencias, nunca de la copia que se comprueba.

## Por clave \{#by-key}

| Respuesta | Significado |
|---|---|
| Activa | La licencia es válida. La página muestra a quién se emitió, sus sitios, plataformas y fechas. |
| En configuración | Está pagada; la copia aún no está disponible. |
| Revocada | Una copia que use esta clave no tiene licencia. |
| No existe una licencia con esa clave | Compárala con el certificado. |
| No es una clave de LifeWell | Las claves comienzan con `LIFEWELL-`. |

## Por sitio web \{#by-website}

| Respuesta | Significado |
|---|---|
| Con licencia | El archivo del sitio identifica una licencia activa que cubre esa dirección. |
| No cubre este sitio | El archivo identifica una licencia de otro sitio. |
| No identifica una licencia válida | Una copia que publica ese archivo no tiene licencia. |
| No hay archivo de licencia | El sitio no publica un archivo de licencia de LifeWell. |
| No se pudo acceder | Inténtalo de nuevo en unos minutos. |

Si el propio servicio de licencias no responde, eso no dice nada sobre la licencia. Inténtalo de nuevo en un momento.

La comprobación solo muestra campos públicos. Nunca aparece una dirección de correo ni un precio.

## Dentro de una copia con licencia \{#inside-a-licensed-copy}

Una copia con licencia comprueba su propia clave una vez al iniciarse y otra vez cuando se vuelve a abrir. Si la licencia está revocada o no cubre el sitio, la copia
muestra que la licencia no está activa. No se elimina nada de lo que alguien registró, y una caída de nuestro lado nunca impide que una copia funcione.
