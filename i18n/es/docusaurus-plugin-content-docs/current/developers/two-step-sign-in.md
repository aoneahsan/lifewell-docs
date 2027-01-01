---
title: "Verificación en dos pasos con una aplicación de autenticación"
description: Activa la verificación en dos pasos de tu cuenta de LifeWell, guarda tus códigos de recuperación y elige si se recuerda un navegador durante 30 días.
keywords: [verificación en dos pasos de lifewell, autenticación de dos factores, aplicación de autenticación, códigos de recuperación]
topics: [developers, security]
sidebar_position: 7
last_update:
  date: 2026-12-31
  author: El equipo de LifeWell
sidebar_label: "Verificación en dos pasos"
---

# Verificación en dos pasos \{#two-step-sign-in}

La verificación en dos pasos te pide un código de seis dígitos de una aplicación de autenticación cada vez que inicias sesión en LifeWell, después de entrar con Google.
Quien consiga entrar en tu cuenta de Google sigue sin poder entrar en tu registro de LifeWell sin tu teléfono. Para ti es opcional, y es obligatoria para todas las
personas que usan el panel de administración.

## ¿Cómo la activo? \{#how-do-i-turn-it-on}

1. Abre **Ajustes → Seguridad → Verificación en dos pasos** y elige **Activar la verificación en dos pasos**.
2. Escanea el código QR con Google Authenticator, Microsoft Authenticator, 1Password, Bitwarden u otra aplicación que genere códigos de seis dígitos. Si no puedes escanearlo, escribe la clave que aparece debajo.
3. Escribe el código que muestra la aplicación. La verificación en dos pasos queda activada en cuanto LifeWell lo acepta.

## ¿Qué son los códigos de recuperación? \{#what-are-recovery-codes}

Cuando la activas, LifeWell muestra **10 códigos de recuperación**, una sola vez. Cada uno tiene diez letras y números, como `K7M2P-9QXDT`, y te permite entrar
una única vez si pierdes el teléfono o se borra su contenido. Guárdalos como archivo de texto o cópialos en algún lugar que no sea tu teléfono.

- Cada código solo sirve una vez.
- Durante los diez minutos siguientes a usar uno, puedes configurar tu teléfono nuevo. Con él llegan diez códigos de recuperación nuevos. Si todavía tienes el
  teléfono anterior, puedes saltarte ese paso.
- **Crear códigos nuevos** reemplaza el conjunto entero, y los anteriores dejan de funcionar. Antes pide un código actual.

Si perdiste el teléfono y los códigos, escríbenos desde la [página de contacto](https://lifewellapp.com/contact) con el correo con el que inicias sesión.
Comprobamos que la cuenta es tuya antes de desactivar por ti la verificación en dos pasos.

## ¿Qué hace “Recordar este navegador durante 30 días”? \{#what-does-remember-this-browser-for-30-days-do}

En la pantalla donde escribes el código también está **Recordar este navegador durante 30 días**. La casilla aparece desmarcada, y así sigue si no la
marcas tú.

- **Desmarcada:** LifeWell vuelve a pedirte un código en el siguiente inicio de sesión.
- **Marcada:** este navegador, en este dispositivo, omite el código durante 30 días desde ese momento. Otro navegador o dispositivo seguirá pidiéndolo.

La aplicación para Android no tiene esa casilla. Pide el código una vez, cuando inicias sesión en ella, y no vuelve a pedirlo hasta que cierras sesión.

Al cerrar sesión termina para ese navegador. **Ajustes → Seguridad → Navegadores que omiten el código** enumera todos los navegadores recordados, cuándo se recordó cada uno
y cuándo caduca; **Olvidar este navegador** termina con uno y **Olvidar todos los navegadores**, con todos. Desactivar la verificación en dos pasos los olvida a todos.

Un navegador recordado sigue pidiendo un código para crear o mostrar una clave de acceso o la clave de un webhook, para permitir que una aplicación cambie algo,
para confirmar una eliminación que preparó una aplicación y para cambiar la propia verificación en dos pasos.

## ¿En qué otros momentos se pide un código? \{#where-else-does-it-ask-for-a-code}

- **Al crear una clave de acceso, un calendario compartido o una dirección de webhook, o al volver a mostrarlos,** salvo que hayas dado un código en los últimos
  10 minutos. Consulta [Claves de acceso](./authentication.md#can-i-see-a-token-again).
- **Al conectar una aplicación o un asistente de IA.** Consulta [Asistentes de IA](./mcp.md#what-does-the-consent-page-ask).
- **Al confirmar una eliminación** que preparó una aplicación o un asistente.
- **Al crear códigos de recuperación nuevos y al desactivar la verificación en dos pasos.**

## ¿Tienen que usarla quienes administran LifeWell? \{#do-admins-have-to-use-it}

Sí. En las [páginas de administración](../admin.md) se controlan cuentas y planes, así que el personal inicia sesión con un código de una aplicación de autenticación
además de Google. El navegador que le pediste a LifeWell que recordara no lo pide durante 30 días, y aquí tampoco.
