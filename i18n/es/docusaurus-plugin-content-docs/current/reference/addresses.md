---
title: Direcciones que se conservan
description: "Las noventa y seis direcciones públicas originales de LifeWell siguen respondiendo, hay cuarenta y cuatro más y los enlaces antiguos redirigen."
keywords: [direcciones de lifewell, enlaces permanentes, redirecciones, mapa del sitio, urls conservadas]
topics: [reference, seo]
sidebar_position: 2
---

# Direcciones que se conservan \{#addresses-that-do-not-move}

Noventa y seis direcciones públicas de [lifewellapp.com](https://lifewellapp.com) quedaron fijas con la reconstrucción, y todas siguen
respondiendo: noventa y dos como la página que siempre fueron y cuatro calculadoras antiguas como una redirección permanente. Desde entonces se
añadieron cuarenta y cuatro, fijas del mismo modo: `/features/professionals`, `/changelog`, `/how-lifewell-works`, `/apps`, `/verify-license`,
`/compare` con sus treinta y dos comparaciones, y `/white-label` con cinco páginas debajo.

Se conservan porque ya son públicas: los buscadores las indexaron, aparecen en aplicaciones instaladas o tienen enlaces que no controlamos. **La reconstrucción cambia el código, no esos compromisos.**

## Qué incluyen las noventa y seis originales \{#what-is-in-the-ninety-six}

| Grupo | Cantidad | Ejemplos |
|---|---|---|
| Páginas públicas principales | 9 | `/` · `/features` · `/about` · `/contact` · `/get-involved` · `/support` · `/sitemap` · `/blog` · `/feed` |
| Publicaciones del blog | 47 | `/blog/<slug>` |
| Páginas de funciones | 28 | `/features/<slug>` |
| Herramientas | 5 | El grupo original incluye `/tools` y cuatro direcciones que ahora redirigen a ZTools. |
| Páginas independientes | 3 | `/baby-names` · `/blood-donors` · `/health-tools` |
| Páginas legales y de cumplimiento | 4 | `/privacy` · `/terms` · `/delete-account` · `/permissions` |

El directorio de profesionales es una pantalla con la sesión iniciada, en `/professionals`, y no se indexa. La página pública de la función,
`/features/professionals`, es una de las cuarenta y cuatro que se añadieron después. Consulta [Profesionales](../features/professionals.md).

:::note[`/feed` es el canal del blog, y nunca un canal social]
Es el **canal público y legible del blog**, la versión para personas de `/feed.xml`. El área `/community`, para quienes iniciaron sesión, tiene su
propia lista de publicaciones de grupo y no usa `/feed`.
:::

Las cuatro direcciones legales figuran en la ficha de Google Play y en el formulario de seguridad de datos. Un error 404 en `/privacy` o `/delete-account` es un incumplimiento de las normas y no solo un enlace roto, y por eso están en esta lista y no en
una de cosas que estaría bien tener.

## Cada página de función sigue describiendo su función \{#a-feature-page-keeps-describing-a-feature}

La reconstrucción unificó algunas pantallas duplicadas. Sus páginas públicas siguen funcionando y explicando lo que puedes hacer, con la nueva ubicación de la función.

## Redirecciones \{#redirects}

Veintiuna direcciones base, todas permanentes. Las cuatro direcciones de calculadoras retiradas también redirigen bajo cada uno de los nueve
prefijos de idioma.

### Hacia ZTools \{#out-to-ztools}

| Desde | Hacia |
|---|---|
| `/tools/child-growth` | [ZTools](https://ztools.zaions.com/child-growth-percentile-calculator) |
| `/tools/waist-hip-ratio` | [ZTools](https://ztools.zaions.com/waist-hip-ratio-calculator) |
| `/tools/wellness-weight-gain` | [ZTools](https://ztools.zaions.com/pregnancy-weight-gain-calculator) |
| `/tools/interval-timer` | [ZTools](https://ztools.zaions.com/workout-timer) |
| `/tools/bmi-calculator` | `ztools.zaions.com/bmi-calculator` |
| `/tools/tdee-calculator` | `ztools.zaions.com/tdee-calculator-advanced` |
| `/tools/bmr-calculator` | `ztools.zaions.com/bmr-calculator` |
| `/tools/macro-calculator` | `ztools.zaions.com/macronutrient-calculator` |
| `/tools/protein-calculator` | `ztools.zaions.com/protein-intake-calculator` |
| `/tools/body-fat-calculator` | `ztools.zaions.com/body-fat-calculator` |
| `/tools/ideal-weight-calculator` | `ztools.zaions.com/ideal-weight-calculator` |
| `/tools/heart-rate-zones` | `ztools.zaions.com/heart-rate-zone-calculator` |
| `/tools/age-calculator` | `ztools.zaions.com/age-calculator` |
| `/tools/workout-timer` | `ztools.zaions.com/workout-timer` |
| `/features/tdee-calculator` | `ztools.zaions.com/tdee-calculator-advanced` |

### Hacia la pantalla que las reemplazó \{#in-to-the-screen-that-replaced-them}

| Desde | Hacia |
|---|---|
| `/data-deletion` | `/delete-account` |
| `/tools/calorie-counter` | `/health/calories` |
| `/tools/fasting-tracker` | `/health/fasting` |
| `/tools/sleep-tracker` | `/health/sleep` |
| `/tools/step-counter` | `/health/steps` |
| `/features/health-tracking` | `/features/health-tracking-vitals` |

El destino puede cambiar si cambia de lugar la pantalla correspondiente. La redirección nunca se elimina.

## Archivos en la raíz \{#files-at-the-root}

`sitemap.xml` · `feed.xml` · `robots.txt` · `llms.txt` · `llms-full.txt` · `ai.txt` · `pricing.txt` · `humans.txt`

El mapa del sitio y el canal RSS se **generan al compilar** desde el catálogo de rutas, no se mantienen a mano, así que no pueden
apartarse de lo que el sitio publica de verdad. En la aplicación 2.x los dos se escribían a mano, y se habían quedado atrás.

`robots.txt` permite por su nombre los rastreadores de IA (GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Claude-User, anthropic-ai, PerplexityBot,
Perplexity-User, Google-Extended, Applebot, Amazonbot, CCBot y Bytespider) y les repite las reglas de las rutas privadas, porque un rastreador
obedece a su propio grupo e ignora el general.

## Por qué las direcciones no coinciden con las áreas \{#why-the-addresses-do-not-match-the-areas}

`/health/mood-journal` pertenece a Mente y `/health/menopause` a Etapas de la vida. El prefijo no acierta con el área, y se queda así a propósito. Consulta [Las siete áreas](../domains/overview.md#why-the-addresses-do-not-match-the-areas).

## Rutas que no aparecen en la lista \{#not-in-the-list}

`/search` falta a propósito en el mapa del sitio y lleva la marca `noindex`. Es una página con la sesión iniciada que busca en el registro de una
sola persona: allí no hay nada para un rastreador, y una página de búsqueda dentro del índice de un buscador es una invitación a tantearla.
