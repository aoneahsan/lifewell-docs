---
title: "Diez idiomas, y las unidades aparte"
description: "LifeWell ofrece diez idiomas en la aplicación y en esta documentación, con lectura de derecha a izquierda en árabe y urdu. Las unidades van aparte."
keywords: [idioma de lifewell, traducción, i18n, unidades métricas e imperiales, es-419]
topics: [concepts, i18n, accessibility]
sidebar_position: 6
sidebar_label: "Idioma y unidades"
---

# Idioma y unidades \{#language-and-units}

## Elige un idioma \{#choose-a-language}

LifeWell ofrece inglés, chino simplificado, hindi, español, árabe, francés, portugués de Brasil, ruso, japonés y urdu. Elige un
idioma en el encabezado o en **Ajustes → Preferencias**. El árabe y el urdu también cambian la dirección de la página, para que todo
se lea con naturalidad de derecha a izquierda.

Tu elección sigue a tu cuenta en todos los dispositivos. No cambia las unidades que elegiste para tus mediciones. La documentación y
las páginas públicas tienen una dirección en cada idioma, así que puedes enviar a alguien directamente la versión que lee.

Dos detalles, por si alguna vez lees los archivos de traducción:

- **Las claves describen el significado, no las palabras inglesas.** Cambiar la redacción de una frase no rompe nada.
- **Ninguna frase se arma a partir de fragmentos traducidos.** Una clave contiene la frase entera e inserta
  sus valores, porque el orden de las palabras cambia entre idiomas.

## Las unidades son una preferencia, no un idioma \{#units-are-a-preference-not-a-language}

**Métricas** o **Imperiales** es elección tuya, en **Ajustes → Preferencias**, y está separada del idioma a propósito. Una persona que
lee en inglés piensa en libras y otra en kilogramos; ninguna de las dos cosas se deduce del idioma en que está la aplicación.

Por debajo, **el registro guarda una sola unidad canónica y convierte al leerla**. Eso tiene dos consecuencias:

- Cambiar tu preferencia vuelve a mostrar el historial en otras unidades sin reescribirlo.
- Cada entrada lleva su propia unidad, así que cambiar la preferencia no puede reinterpretar en silencio doce años de mediciones.

## Fechas, números y primer día de la semana \{#dates-numbers-and-the-first-day-of-the-week}

Las fechas y los números siguen el idioma que elegiste, con el soporte de idiomas del propio dispositivo. Por eso una fecha puede
leerse *8 September 2026* en inglés y seguir otro orden en otro idioma. **La semana comienza el** es un ajuste aparte, que se guarda
en este dispositivo: lunes, domingo o sábado. Cambiar de idioma no lo mueve en silencio.

El día al que pertenece una entrada lo determina **tu dispositivo**, no un servidor. Consulta [El modelo de datos](./data-model.md#the-date-comes-from-your-device).

## Accesibilidad \{#accessibility}

La interfaz utiliza React Aria Components para el manejo del teclado y la conexión con lectores de pantalla
de cada control interactivo, en vez de dejar esa tarea a cada página.

La base con la que se construye cada pantalla: contraste AA, foco visible, uso completo con teclado, un mínimo de 44 píxeles para lo
que se toca, un diseño que funciona de 320 a 2560 píxeles de ancho y un [ajuste de movimiento reducido](./appearance.md#motion) que
quita las animaciones sin quitar información.

Las gráficas llevan una tabla legible con los mismos números, así que nunca son la única forma de llegar a un valor.
