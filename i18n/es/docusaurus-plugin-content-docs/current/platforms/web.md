---
title: "LifeWell en la web: navegadores y límites"
description: "LifeWell en Chrome, Edge, Firefox o Safari, con la misma cuenta que en Android, y cómo funcionan en un navegador los recordatorios y el uso sin conexión."
keywords: [aplicación web lifewell, navegadores compatibles, aplicación web progresiva, pwa]
topics: [platforms, web]
sidebar_position: 1
sidebar_label: "Web"
---

# Web \{#web}

[lifewellapp.com](https://lifewellapp.com) abre LifeWell en un navegador. La aplicación para Android comparte la cuenta y el registro,
mientras que las notificaciones y la forma de compartir funcionan como lo permite cada plataforma.

## Navegadores \{#browsers}

Versiones actuales de Chrome, Edge, Firefox y Safari. La aplicación necesita JavaScript; las páginas públicas se pueden leer sin él.

## Lo que no tiene la versión web \{#what-the-web-build-does-not-have}

Algunas acciones dependen del navegador y del sistema operativo:

- **Recordatorios locales que lleguen con la aplicación cerrada.** Android programa los avisos compatibles de eventos y de bienestar
  cuando se permiten las notificaciones. Una pestaña cerrada del navegador no puede entregar esos avisos del dispositivo. Los avisos de
  dosis pendientes son iguales en las dos: aparecen en la bandeja de entrada de LifeWell.
- **Una hoja de compartir del sistema.** Al compartir una [lista de compras](../features/shopping-list.md) en la web, se abre la vista para
  compartir dentro de la aplicación, con una acción explícita para copiar al portapapeles, en lugar de la hoja del sistema.
- **Registrar por dónde vas.** El [historial de ubicaciones](../features/maps.md#location-history) lo registra la aplicación para Android.
- **Elegir un número de los contactos de tu teléfono.** El
  [botón Contactos](../domains/people.md#choosing-a-number-from-your-contacts) está en la aplicación para Android.

La misma cuenta y los mismos registros guardados están en las dos plataformas. La guía de cada función explica sus permisos y cómo llegan los
avisos.

## Añadirla a la pantalla de inicio \{#adding-it-to-a-home-screen}

La mayoría de los navegadores ofrecen instalarla, y con eso tienes un icono y una ventana sin barra de direcciones. En **Ajustes →
Preferencias** está **Instalar LifeWell**, donde el navegador lo permite, y también los tres pasos para Safari en un iPhone o iPad. Es la
misma aplicación web, y se mantiene al día por sí sola.

## Sin conexión \{#offline}

La aplicación web bloquea la página actual cuando se corta la conexión. Con **Seguir trabajando sin conexión** activado, puedes elegir que algunas entradas rápidas esperen en este dispositivo; el resto del registro
sigue necesitando el servidor. La aplicación no guarda páginas para abrirlas sin conexión. Consulta
[Sin conexión y sincronización](../concepts/offline-and-sync.md).

## Las páginas públicas \{#the-public-pages}

Algunas direcciones funcionan sin ninguna cuenta: las [herramientas](../features/tools.md), el explorador de nombres de bebé, el
directorio de donantes de sangre, el blog, las páginas de funciones, las comparaciones, el historial de cambios y las cuatro páginas
legales. Son páginas normales, servidas como HTML real y no armadas por JavaScript después de cargar, así que un buscador o un rastreador
de IA lee las mismas palabras que tú.
