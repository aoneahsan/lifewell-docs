---
title: Contribuir a esta documentación
description: "Cómo corregir una página, qué pertenece aquí y la regla principal: esta documentación solo puede describir lo que el producto hace de verdad."
keywords: [contribuir a documentación lifewell, editar documentación, repositorio de documentación]
topics: [about]
sidebar_position: 3
---

# Contribuir a esta documentación \{#contributing-to-these-docs}

Esta documentación está en un [repositorio público](https://github.com/aoneahsan/lifewell-docs). El código
de la aplicación no es público.

## Corregir una página \{#correcting-a-page}

Todas las guías y todos los artículos tienen al pie un enlace **Editar esta página**. Abre el archivo en GitHub, donde puedes proponer un cambio
sin clonar nada. En una página traducida abre el archivo en inglés; las traducciones están en la carpeta `i18n`, con una carpeta para cada
idioma.

Las correcciones pequeñas (una dirección equivocada, un número de versión viejo, una frase que dejó de ser cierta) son las contribuciones más útiles,
y no hace falta hablarlas antes.

## La única regla \{#the-one-rule}

**Una página solo puede describir lo que el producto hace de verdad.** Por eso:

- Si algo no está construido, la página dice **no está construido**, no *próximamente*.
- Si algo está construido pero no activado, la página dice cuál de los dos es el caso.
- Si una cifra puede comprobarse, sale del código y no de la memoria.
- Cada límite aparece junto a la afirmación que limita, en el mismo párrafo. Una advertencia tres secciones más adelante es una advertencia que nadie lee.

## La voz del sitio \{#voice}

Las páginas en inglés hablan en segunda persona y **sin contracciones**: *it is* y *does not*, completos. Sin signos de exclamación, en inglés británico y con
mayúscula solo al principio de los títulos.

Una frase corta que afirma y, después, otra más larga que la matiza o que da permiso a quien lee. Esa es la forma de la mayoría de estas páginas, y seguirla
es más útil que seguir una guía de estilo.

Nunca *empower*, *journey*, *seamless*, *unlock* ni *effortless*, ni ninguna forma de decir las cosas que trate un hueco en el registro de alguien como un
fracaso.

## Ejecutar el sitio localmente \{#running-it-locally}

```bash
yarn install
yarn build
yarn serve
```

`yarn build` genera los diez idiomas. `yarn build:en` genera solo las páginas en inglés, y eso basta para comprobar una corrección en una de
ellas.

La compilación también comprueba los enlaces: un enlace interno roto la hace fallar en lugar de publicarse.

## Qué no pertenece aquí \{#what-does-not-belong-here}

- Cualquier cosa que pueda identificar a una persona, incluida una cuenta real, un correo electrónico real o una captura con el registro de alguien.
- Credenciales de cualquier clase. Este repositorio es público.
- Planes internos, hojas de ruta o listas de tareas.
