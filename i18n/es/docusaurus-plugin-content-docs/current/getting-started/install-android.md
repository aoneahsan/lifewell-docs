---
title: "Instalar LifeWell en Android"
description: LifeWell para Android es la misma aplicación, hecha con Capacitor. Descárgala de Google Play y entra con Google; el registro es el mismo que en la web.
keywords: [lifewell android, google play, aplicación capacitor, instalar lifewell android]
topics: [getting-started, android]
sidebar_position: 2
sidebar_label: "Instalar en Android"
---

# Instalar en Android \{#install-on-android}

La aplicación para Android es la misma que la versión web, empaquetada con Capacitor. Lee el mismo registro y entra con la misma
cuenta, así que lo que escribes en el teléfono aparece en la computadora, y al revés.

## Cómo obtenerla \{#getting-it}

[LifeWell en Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.lifewell)

| | |
|---|---|
| Identificador de la aplicación | `com.aoneahsan.lifewell` |
| Versión mínima de Android | **Android 9 (API 28)** |
| Serie de versiones que cubre esta documentación | **3.x** |

Un dispositivo anterior a Android 9 no puede instalarla. Ese mínimo es un ajuste de la compilación, no una norma, y lo
indicamos aquí porque Google Play oculta la ficha sin explicar por qué.

## Qué añade Android \{#what-the-android-build-adds}

- **Avisos compatibles del dispositivo.** Android puede entregar recordatorios de eventos y bienestar cuando
  permites las notificaciones, incluso con la aplicación cerrada. Los avisos de dosis pendientes permanecen
  en la bandeja de entrada de LifeWell. Consulta [Recordatorios](../features/reminders.md).
- **Inicio de sesión y almacenamiento de sesión nativos.** La sesión se guarda en el almacén de claves del
  sistema, no en el almacenamiento del navegador.
- **El registro de ubicación**, que está desactivado hasta que tú lo actives, y un botón **Contactos** junto a cada
  número de teléfono.

La lista completa está en [Android](../platforms/android.md#what-the-android-build-adds).

## Qué permisos no pide \{#what-it-does-not-ask-for}

La aplicación declara a propósito muy pocos permisos y explica cada uno en `/permissions`. Nada pide acceso a los SMS ni
al registro de llamadas; los contactos solo se piden cuando pulsas Contactos junto a un número de teléfono, y los
recordatorios nunca piden el permiso de alarmas exactas. Se programan sin hora exacta a propósito, porque Google reserva
las alarmas exactas para despertadores y calendarios.

La tabla completa está en [Android](../platforms/android.md#permissions).

## Actualizaciones \{#updating}

Google Play entrega las actualizaciones nativas. Las instalaciones compatibles también pueden recibir
paquetes firmados de Native Update para los recursos web. El aviso dentro de la aplicación te indica cuándo
una nueva versión exige actualizar. Consulta [Actualizaciones inalámbricas](../platforms/android.md#over-the-air-updates).
