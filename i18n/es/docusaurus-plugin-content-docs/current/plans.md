---
title: "Planes: Free, Pro y Family"
description: "Free, Pro y Family: qué incluye cada plan, cómo funcionan las plazas de Family y las dos formas de pagar. Pro cuesta $9.99 al mes y Family $8.99 por plaza."
keywords: [planes de lifewell, precios de lifewell, plan gratis, plan pro, plan familiar, plazas familiares, pagos de google play]
topics: [plans, account]
sidebar_position: 8
sidebar_label: "Planes"
---

# Planes \{#plans}

Hay tres niveles. [`/plans`](https://lifewellapp.com/plans), en la aplicación, es la versión al día de esta página: se forma
con la misma tabla que usa el servidor para aplicar los límites.

Los precios están en dólares estadounidenses.

| | Free | Pro | Family |
|---|---|---|---|
| Mensual | $0 | **$9.99** | **$8.99 por plaza** |
| Anual | $0 | **$99.90** | **$89.90 por plaza** |
| Plazas | 1 | 1 | 3 o más, sin límite superior |
| Personas que puedes registrar | 50 | Sin límite | Sin límite |
| Entradas | Sin límite | Sin límite | Sin límite |
| Almacenamiento | 5 GB | 50 GB | 200 GB, compartidos entre las cuentas |
| Exportar el intervalo de fechas que elijas, hasta 5000 filas por tabla | Sí | Sí | Sí |
| Enlaces compartidos de solo lectura | Sí | Sí | Sí |
| Exportaciones programadas | — | Sí | Sí |
| Solicitudes de consulta pendientes | Hasta 10 | Sin límite | Sin límite |
| Estimaciones de alimentos con IA al mes | 50 | 1000 | 1500 por persona |
| Notas de IA sobre tus mediciones al mes | 10 | 100 | 150 por persona |
| Grabaciones de “Cuéntalo” convertidas en registros al mes | 20 | 200 | 300 por persona |
| Cómo piensa la IA | Spark, rápida y ligera | Pulse, piensa con más detalle | Surge, piensa más a fondo |
| Claves de acceso para tus propios programas | 5 | 25 | 25 |
| Solicitudes de otras aplicaciones al día | 5000 | 50 000 | 50 000 |
| Direcciones de webhook | 3 | 20 | 20 |
| Aplicaciones conectadas, como Claude o ChatGPT | 3 | 10 | 10 |
| Calendarios compartidos | 3 | 10 | 10 |

Family empieza en tres plazas: $26.97 al mes por las tres. Eliges cuántas al comprar y después las repartes. Pro también
tiene Surge cuando llevas tres meses seguidos en ese plan.

## Plazas Family \{#family-seats}

Una plaza cambia el plan de otra persona. No cambia nada más.

- **A quién puedes asignarla.** A una persona que ya esté conectada contigo en LifeWell como familiar y figure en tu [grupo Familia](./domains/people.md#connections-and-groups). No se puede asignar a desconocidos.
- **No comparte nada.** No puedes ver el registro, las entradas, las personas ni los archivos de quien ocupa una de tus plazas, y
  esa persona tampoco puede ver los tuyos. Lo que ves es que ocupa una plaza y la fecha en que la tomó.
- **Cualquiera de las dos partes puede terminarla** en cualquier momento.
- **Si el plan termina, terminan todas sus plazas.** Cada registro permanece como estaba. Lo que exceda los límites de Free pasa a ser de solo lectura hasta que esa persona elija un plan propio.

## Cómo se definen los límites de Free \{#how-the-free-tier-is-drawn}

Los niveles no se separan por cuánto del producto recibes, sino por **lo que cuesta ofrecer cada uso**:

- Una fila de una tabla no cuesta nada. Por eso Free es generoso con ellas: 50 personas, entradas sin límite y enlaces
  compartidos de solo lectura.
- El almacenamiento cuesta dinero de verdad, pero no por cada uso, así que en Free es menor en lugar de no existir.
- Una estimación de IA, una nota sobre tus mediciones y una grabación de Cuéntalo cuestan dinero cada vez que se piden,
  así que son las que tienen el límite más ajustado, y **si usas tu propia clave, esos límites desaparecen en todos los
  planes, también en Free**. Si tu clave no se acepta, LifeWell te lo dice y te lleva a **Ajustes → IA**; nunca recurre a
  otra clave en su lugar.
- Una tarea que ejecutamos con un temporizador es trabajo recurrente que nadie pidió en ese momento, así que las exportaciones
  programadas son parte de los planes de pago.

**Exportar está en todos los planes**, y no es un descuido. Un producto que guarda tu vida y te cobra por devolvértela tiene un
rehén.

## Dos formas de pagar \{#two-ways-to-pay}

### En la web \{#on-the-web}

`/profile/premium` muestra los planes y cómo pagar. Los pagos con tarjeta pasan por Polar, que cobra como revendedor y te envía las
facturas. LifeWell nunca ve el número de tu tarjeta. El plan se renueva hasta que canceles, y al cancelar lo conservas hasta el
final del período que pagaste. Donde se ofrece, también puedes transferir el dinero y avisarnos.

### En Android \{#on-android}

En Android, las compras pasan por **Google Play Billing**, porque Google exige que los productos digitales se vendan así en Android.
Dentro de la aplicación nunca hay un enlace para pagar en otro lugar, y el panel de Android nunca muestra un precio de la web ni
compara los dos.

Cuando las suscripciones están disponibles en la aplicación, Google Play procesa la compra en tu moneda. Tu plan de LifeWell sigue asociado a tu cuenta y puedes gestionar la suscripción en Google Play.

## Cómo se aplican los límites del plan \{#what-a-plan-actually-gates}

El servidor dice que no. Un límite no es un botón escondido: si pasas de un tope, es la base de datos la que rechaza lo que
quieres guardar, no la pantalla la que deja de ofrecértelo. Por eso un límite se cumple también cuando la solicitud no viene de la aplicación.

Los límites están en la fila de cada plan, así que pueden cambiar sin publicar una versión nueva. Las cifras de arriba son las que tienen hoy los planes.

## Concesiones y fechas de finalización \{#grants-and-end-dates}

Un plan aplicado por un administrador lleva su propia fecha de finalización y el motivo por el que se concedió. No se puede
conceder un plan ya vencido, porque sería invisible en todas las pantallas y no mostraría ningún error.

Una [recompensa por invitación](./features/referrals.md) amplía un plan de pago en vez de sustituirlo.

## Cambiar o terminar un plan \{#changing-or-stopping}

- **Web:** una suscripción con tarjeta se renueva cada mes o cada año hasta que la canceles. Al cancelar, conservas el plan hasta que termine el período pagado. Una transferencia bancaria compra un solo período y no se renueva sola: el plan baja de nivel en la fecha que se muestra, salvo que pagues otro.
- **Android:** gestiona o cancela la suscripción en Google Play, que es donde está la compra. Si cancelas allí, el plan
  sigue activo hasta que termine el período que ya pagaste. LifeWell no tiene un control propio para cancelar, porque la
  compra está en manos de Google, y un botón que no hace nada es peor que no tener botón.

Con una suscripción con tarjeta, lo demás está en `/profile/premium`, en **Tu suscripción**:

- **Pasar al pago anual**, **Pasar al pago mensual** y el número de plazas de Family. Los cambios se cobran o abonan por el
  tiempo restante de este período. No puedes reducir las plazas por debajo de las que están ocupadas; primero libera una.
- **Cancelar renovación**, y **Conservar mi plan** para reactivar la renovación antes de que termine el período.
- Para pasar de Family a Pro, cancela la renovación y, cuando termine Family, pulsa **Cambiar a Pro** en su tarjeta.
- **Método de pago y facturas**. Una suscripción en pausa se reanuda allí, y todo lo que hay en tu registro se conserva.

Nada de tu registro cambia cuando termina un plan. Pasas a los límites de Free para lo que añadas desde entonces; lo que ya
registraste se queda, y [exportar](./your-data/export.md) está en todos los planes.
