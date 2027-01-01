---
id: intro
title: "LifeWell: personas y momentos en un solo lugar"
description: "LifeWell reúne a las personas y los momentos de tu vida en un solo lugar: familia, amigos, lo que sabes de ellos, recuerdos y planes. En la web y Android."
keywords: [lifewell, aplicación para la vida, árbol familiar, personas, recuerdos, familia y amistades, aplicación android]
topics: [overview, getting-started]
slug: /intro
sidebar_position: 1
sidebar_label: "LifeWell"
---

# LifeWell \{#lifewell}

**Reúne a las personas y los momentos de tu vida en un solo lugar, con todo lo que los rodea.**

LifeWell reúne a las personas y los momentos de tu vida en un solo lugar. Empiezas por ti, añades a quienes te importan y
conservas lo que sabes de esas personas y los momentos que comparten. Todo lo demás que guarda LifeWell está ahí para
ayudar a que tu vida vaya bien.

LifeWell no es una aplicación de seguimiento de la salud. La salud es un área más, alrededor de las personas de tu vida, y
no el sentido de la aplicación.

## Las siete áreas, contigo en el centro \{#the-seven-areas-and-you-in-the-middle}

| Área | Qué hay en ella |
|---|---|
| [Personas](./domains/people.md) | Familia y trabajo, el árbol familiar, las personas con las que te conectas, grupos y conversaciones |
| [Recuerdos](./domains/memories.md) | Fotos y videos, las descripciones que los hacen legibles, recuerdos y un álbum de recortes |
| [Día a día](./domains/everyday.md) | Calendario, citas, notas, lugares guardados, recordatorios y la lista de compras |
| [Compartir](./domains/sharing.md) | Lo que permitiste leer a otras personas: los enlaces, compartir con alguien cercano y las respuestas que llegan |
| [Salud](./domains/health.md) | Signos vitales, medicamentos, comida, movimiento, sueño, afecciones y resultados de laboratorio |
| [Mente](./domains/mind.md) | Diario, sesiones guiadas, estado de ánimo, gratitud y respiración |
| [Etapas de la vida](./domains/stages.md) | Ciclo, fertilidad, menopausia y la primera infancia |

**Tú** no es una de las siete. Es la cuenta: tu perfil, tu plan, tus ajustes y los controles de todo lo anterior.

Puedes [desactivar](./domains/overview.md#switching-an-area-off) seis de las siete. Desactivar significa dejar en silencio:
el área desaparece del menú, se conserva todo lo que registraste y cualquiera de sus páginas se abre si vas directamente a
ella. Compartir no tiene interruptor, porque lo que permitiste leer a otras personas debe seguir visible para ti.

## Dónde funciona \{#what-it-runs-on}

| | |
|---|---|
| Web | Cualquier navegador actual en [lifewellapp.com](https://lifewellapp.com) |
| Android | La misma aplicación, compilada con Capacitor. Consulta [Android](./platforms/android.md) |
| iOS | [Retirada el 16 de julio de 2026](./platforms/ios.md). No hay una cuenta de Apple Developer para publicarla |
| Extensión de navegador | [No publicada](./platforms/browser-extension.md). No hay nada que instalar |

## Lo que es cierto sobre tu registro \{#what-is-true-of-your-record}

- **Unas pocas entradas rápidas pueden esperar en tu dispositivo.** Si **Seguir trabajando sin conexión** está activado,
  el agua, el estado de ánimo, los pasos, un día del ciclo y un episodio de una afección se envían cuando vuelve la
  conexión. Las demás páginas se pausan sin conexión.
- **Las fotos y los archivos van a tu propio Google Drive**, bajo un permiso que solo alcanza los archivos
  creados por LifeWell. Consulta [Dónde vive tu registro](./your-data/where-it-lives.md).
- **Puedes exportar el intervalo de fechas que elijas** desde la aplicación: los datos en JSON o CSV, o un resumen en PDF.
  Cada tabla tiene un máximo de 5000 filas por exportación. El formato está documentado
  [campo por campo](./reference/export-format.md).
- **Puedes eliminar la cuenta activa, o una sola de sus áreas**, y la aplicación indica cuántos registros tenía el área.
  Las copias de seguridad manuales cifradas pueden conservar una copia anterior hasta su rotación, como explica la página
  de privacidad.

## Versión \{#version}

Esta documentación cubre la aplicación **LifeWell 3.x**, reconstruida sobre una nueva base de datos a partir
de la versión 2.x que llegó a publicarse.

:::warning[El paso de 2.x a 3.0.0 reinició los registros]
Se reemplazó la base de datos sin una ruta de migración. Una actualización directa de 2.x a 3.0.0 no conservaba el registro anterior. La decisión se tomó cuando la aplicación no tenía usuarios reales. Se explica aquí
porque un reinicio deliberado puede parecer un fallo grave a quien abre la aplicación.
:::

## Adónde ir ahora \{#where-to-go-next}

- Instálala: [web](./getting-started/install-web.md) · [Android](./getting-started/install-android.md)
- Después: [el primer uso](./getting-started/first-run.md), [un recorrido breve](./getting-started/tour.md) y
  [el recorrido por la página y la guía de la aplicación](./getting-started/tours-and-walkthrough.md)
- Si vienes por tus datos: [exportar](./your-data/export.md) · [eliminar](./your-data/delete.md) ·
  [el formato de los archivos de exportación](./reference/export-format.md)
- Para conectar LifeWell con una aplicación de calendario, un script o un asistente de IA: [Desarrolladores](./developers/index.md)
