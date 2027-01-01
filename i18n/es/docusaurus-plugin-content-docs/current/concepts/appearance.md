---
title: "Apariencia: tema, color, texto y movimiento"
description: "Un icono y un panel para tema, color, esquinas, espaciado, tamaño del texto, tipo de letra, paneles y movimiento. Se aplican antes de que aparezca nada."
keywords: [tema de lifewell, modo oscuro, ajustes de apariencia, tamaño del texto, movimiento reducido]
topics: [concepts, appearance]
sidebar_position: 5
sidebar_label: "Apariencia"
---

# Apariencia \{#appearance}

Un icono en la barra superior. Un panel. Todos los ajustes de apariencia reunidos allí, en todas las
pantallas, tanto si iniciaste sesión como si no.

## Los ocho ajustes \{#the-eight-settings}

| Ajuste | Opciones | Qué cambia |
|---|---|---|
| **Tema** | Oscuro, Claro, Sistema | Oscuro o claro, o lo que tenga tu dispositivo |
| **Color** | Atardecer, Océano, Musgo | El color de acento y los tonos neutros que lo rodean |
| **Esquinas** | Cuadradas, Ligeras, Suaves, Redondeadas | Cuánto se redondea todo |
| **Espaciado** | Compacto, Cómodo, Amplio | Cuánto espacio ocupa cada fila |
| **Tamaño del texto** | Pequeño, Mediano, Grande | Toda la escala de tamaños, no solo el texto corrido |
| **Tipo de letra** | Editorial, Sencilla | La letra en que está compuesta la aplicación. Las dos ya están en tu dispositivo |
| **Paneles** | Sólidos, Translúcidos | Cómo se ven los paneles sobre la página |
| **Movimiento** | Sistema, Completo, Reducido | Cuánto se mueve |

Los cambios se aplican al elegirlos, y **Restablecer valores iniciales** está al pie del panel.

## Antes de mostrar la primera pantalla \{#applied-before-the-first-paint}

Los ajustes se leen y se aplican a la página **antes de que se muestre nada**. Así no aparece por un instante
el tema equivocado mientras arranca la aplicación: el tema ya está decidido.

Por eso se guardan en un solo lugar y se aplican desde una misma tabla, no desde componentes aislados. Un
color o una redondez fijados directamente en un componente quedan fuera del alcance de este panel. El control
único existe para evitarlo.

## Movimiento \{#motion}

**El movimiento nunca es la única forma de comunicar algo.** Reducirlo elimina las animaciones sin quitar información.

*Sistema* sigue a tu dispositivo. La página recibe la respuesta, no la palabra *Sistema*, y ese detalle importa: una regla
`prefers-reduced-motion` por sí sola se impondría a cualquier ajuste, así que quien tiene un sistema operativo que pide menos
movimiento no podría elegir el movimiento completo en la aplicación. Resolverlo una sola vez hace que *Completo* sea completo.

## Dónde se guarda \{#where-it-is-kept}

Tus elecciones se guardan en este dispositivo. Mientras **Sincronizar mi apariencia entre dispositivos** está activado, en
**Ajustes → Preferencias**, también siguen a tu cuenta: cambia una en un dispositivo y los demás la adoptan la próxima vez que se
abran. Empieza activado. Desactívalo si quieres una apariencia distinta en la computadora y en el teléfono, y cada dispositivo
conservará la suya.

## Contraste y tamaño de los controles \{#contrast-and-targets}

El contraste AA y un mínimo de 44 píxeles para todo lo que se toca son la base con la que se construye cada pantalla, junto con un
foco visible, el uso completo con teclado y un diseño que funciona de 320 a 2560 píxeles de ancho.
