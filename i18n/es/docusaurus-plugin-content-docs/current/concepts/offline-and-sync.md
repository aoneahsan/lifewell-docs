---
title: "Sin conexión y sincronización: cuando se corta la conexión"
description: "LifeWell se detiene cuando se pierde la conexión y sigue sin recargar cuando vuelve, con la opción de guardar entradas rápidas en este dispositivo."
keywords: [lifewell sin conexión, registrar sin conexión, sincronización, sin internet, seguir registrando sin conexión]
topics: [concepts, offline]
sidebar_position: 4
sidebar_label: "Sin conexión y sincronización"
---

# Sin conexión y sincronización \{#offline-and-sync}

LifeWell comprueba si puede completar una solicitud real a la aplicación. Cuando se pierde la conexión, un
mensaje de pantalla completa detiene la página actual. Desaparece cuando vuelve la red y una solicitud nueva
se completa; la página continúa sin recargarse.

## Qué funciona sin señal \{#what-works-with-no-signal}

**Seguir trabajando sin conexión**, en **Ajustes → Preferencias**, está activado hasta que lo desactives. Con él activado, el mensaje
de conexión ofrece **Seguir registrando sin conexión**, que te devuelve la página con una barra fina encima. El agua, el estado de
ánimo y los pasos pueden entonces esperar en este dispositivo, y también un día del ciclo y un episodio de una afección, cada uno
desde su propia página. Se envían cuando vuelve la conexión.

Las entradas que esperan aparecen como guardadas en este dispositivo y todavía sin sincronizar, con **Intentar sincronizar ahora** al
lado. Compruébalo antes de contar con una. Un dispositivo guarda hasta 1000 entradas en espera y rechaza la siguiente con un mensaje,
así que ninguna de las que ya esperan se pierde para hacerle sitio.

Al cerrar sesión se envía primero lo que está en espera, si tu conexión lo permite. Lo que no se pueda enviar se elimina del
dispositivo junto con todo lo demás que es tuyo.

Un recordatorio de Android que ya estaba programado en el dispositivo puede llegar sin conexión.

## Qué no funciona \{#what-does-not}

- **Páginas nuevas y recursos no cargados.** El service worker no guarda páginas ni intercepta solicitudes.
  Necesitas conexión para abrir una página que aún no se ha cargado.
- **Todo lo demás que lees o escribes.** Las notas, el diario, los medicamentos, los demás seguimientos, los mensajes, la comunidad, lo
  que compartes, las fotos, las citas y el inicio de sesión necesitan el servicio. Solo pueden esperar las entradas mencionadas arriba.
- **Una primera carga sin conexión.** En la web, LifeWell no puede arrancar sin conexión desde una pestaña cerrada. La aplicación para
  Android se abre y muestra el mismo mensaje.

## Cómo se resuelve un conflicto \{#how-a-conflict-is-settled}

Las entradas en espera se envían cuando vuelve una conexión real, y cada una lleva su propia identidad, así que enviarla dos veces no la registra dos veces. El seguimiento sigue aplicando su propia regla:

- Un seguimiento que **suma** trata la segunda entrada como otra medición.
- Un seguimiento que se queda con **la última** la trata como una corrección.

Dos vasos de agua siguen siendo dos entradas. Un segundo estado de ánimo del mismo día ocupa el lugar del primero. Una entrada
pertenece al día en que la hiciste, no al día en que se envió, y no se ve en otro dispositivo hasta que se envía.

## El mensaje de conexión \{#the-banner}

El mensaje de conexión cubre la página y ofrece **Intentar de nuevo**. **Seguir registrando sin conexión** es la única forma de pasarlo,
y solo mientras ese ajuste está activado y tienes la sesión iniciada. La barra fina mantiene entonces a la vista que no hay conexión.
Cuando vuelve, LifeWell envía lo que está en espera y pone la página al día sin recargarla.

## Lo que no se construyó a propósito \{#what-is-deliberately-not-built}

No hay una copia sin conexión de toda la aplicación, y no se envía nada mientras LifeWell está cerrado. Dejar que esperen unas pocas
entradas pequeñas es una forma limitada de conservarlas durante un corte breve.
