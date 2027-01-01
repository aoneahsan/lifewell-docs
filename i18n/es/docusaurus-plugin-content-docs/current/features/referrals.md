---
title: El programa de invitaciones
description: "Invita a alguien: un registro confirmado da puntos, una insignia y, pasado un umbral, un mes de un plan de pago. Cada número es un ajuste."
keywords: [invitaciones de lifewell, invitar a un amigo, recompensas por invitación, mes gratis]
topics: [features, plans]
sidebar_position: 8
---

# El programa de invitaciones \{#the-referral-programme}

Recibes un enlace. Alguien lo abre y crea una cuenta. Cuando su registro queda **confirmado**, ganas puntos y una insignia, y al
pasar un umbral ganas un mes de un plan de pago.

## Qué significa confirmado \{#what-confirmed-means}

Confirmado es una señal real, no un clic: la cuenta invitada tiene que ser nueva **y** tener un correo electrónico verificado. Lo
decide el servidor en el momento en que se cumplen las dos cosas. Un enlace que abre alguien que ya tiene una cuenta no cuenta para
nada.

Esa exigencia es deliberada, porque confirmar una invitación concede un plan de pago. Un programa que premiara un clic sería un
programa que paga por abrir un enlace.

## Reglas que aplica la base de datos \{#the-rules-the-database-enforces}

- **Una misma cuenta solo puede contar como invitada una vez.**
- **No puedes usar tu propia invitación.** El formulario lo dice; quien lo decide es la base de datos.
- **Nada de la entrega de recompensas se puede llamar desde un navegador.** Un *confírmame* al alcance del navegador sería un
  *págame* al alcance del navegador.

## Qué puedes saber sobre las personas invitadas \{#what-you-can-see-about-the-people-you-invited}

Solo el total. Nunca un nombre.

A quien invitó nunca se le muestra una lista de las personas invitadas. Esa promesa la cumplen los permisos de las columnas, no una
pantalla que decide no mostrarla: la consulta que se le permite hacer ni siquiera devuelve el identificador.

## Un mes que se suma al plan \{#a-month-that-extends-rather-than-replaces}

Si ya tienes un plan de pago cuando recibes la recompensa, el mes se añade al final del período vigente. No sustituye el tiempo que pagaste.

Los meses de plan por invitaciones tienen un límite conjunto, entre todas las personas, en cualquier período de 30 días. Una vez
alcanzado, los puntos y la insignia llegan igual, y el mes de plan espera su turno hasta que vuelva a haber espacio.

## Enlaces de plan gratis \{#free-plan-links}

Una segunda recompensa cuenta a las personas que se quedan. Una invitación es *válida* cuando la persona que invitaste se
suscribe, o cuando usa LifeWell suficientes días poco después de unirse, guarda algo cada uno de esos días y tiene algunas
conexiones. Cada cierto número de invitaciones válidas te da enlaces para regalar. Cada enlace le da a una persona un plan de pago
durante un tiempo, funciona una vez y permanece disponible durante un año. Si ya tiene un plan de pago, se amplía, nunca se
reemplaza.

## Cada número es un ajuste de administración \{#every-number-is-an-admin-setting}

Los puntos por cada registro confirmado, la insignia, el umbral, cuántos meses, de qué plan, el límite en cualquier período de 30
días, y qué necesita y qué da una invitación válida son ajustes de la plataforma, no constantes en el código. Pueden cambiar sin
publicar una versión nueva, y la frase que lees se genera con los valores que tengan en ese momento.

Los umbrales y los límites exactos solo los ven las cuentas que iniciaron sesión. Son justo lo que querría saber alguien que monta
una red para abusar del programa.

## Dónde está tu enlace \{#where-it-stands-today}

Está en **Logros**, en **Invitar a alguien**. Cualquier persona que abra este enlace y cree una cuenta contará cuando confirme su correo. Nunca se muestra quién se unió; solo el total.

Si la página dice *Las invitaciones están desactivadas por ahora*, las invitaciones anteriores no cambian y conservas las insignias que obtuviste.

Las invitaciones y sus recompensas aparecen en [la exportación](../reference/export-format.md) como **Personas que invitaste** y **Recompensas por tus invitaciones**.
