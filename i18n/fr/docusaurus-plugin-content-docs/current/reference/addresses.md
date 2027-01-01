---
title: Adresses qui ne changent pas
description: "Les 96 adresses publiques fixées à la reconstruction répondent toujours, 44 autres les ont rejointes, et des redirections gardent les vieux liens valides."
keywords: [adresses LifeWell, liens permanents, redirections, plan du site, adresses fixes]
topics: [reference, seo]
sidebar_position: 2
---

# Adresses qui ne changent pas

Quatre-vingt-seize adresses publiques de [lifewellapp.com](https://lifewellapp.com) ont été fixées lors de la reconstruction, et chacune répond toujours : quatre-vingt-douze par la page qu’elles ont toujours été, quatre anciens calculateurs par une redirection permanente. Quarante-quatre s’y sont ajoutées depuis et sont fixées de la même façon : `/features/professionals`, `/changelog`, `/how-lifewell-works`, `/apps`, `/verify-license`, `/compare` avec ses trente-deux comparaisons, et `/white-label` avec cinq pages en dessous.

Elles sont fixées parce qu’elles sont déjà publiques — indexées par les moteurs de recherche, intégrées à des applications installées, ou citées à des endroits que nous ne contrôlons pas. **La reconstruction change le code, pas les engagements.**

## Ce que contiennent les quatre-vingt-seize \{#what-is-in-the-ninety-six}

| Groupe | Nombre | Exemples |
|---|---|---|
| Pages publiques principales | 9 | `/` · `/features` · `/about` · `/contact` · `/get-involved` · `/support` · `/sitemap` · `/blog` · `/feed` |
| Articles du blog | 47 | `/blog/<slug>` |
| Pages des fonctions | 28 | `/features/<slug>` |
| Outils | 5 | Le groupe d’origine comprend `/tools` et quatre adresses qui redirigent maintenant vers ZTools. |
| Pages indépendantes | 3 | `/baby-names` · `/blood-donors` · `/health-tools` |
| Pages juridiques et réglementaires | 4 | `/privacy` · `/terms` · `/delete-account` · `/permissions` |

L’annuaire des professionnels lui-même est un écran du compte, à l’adresse `/professionals` ; il n’est pas indexé. La page publique de cette fonction, `/features/professionals`, est l’une des quarante-quatre ajoutées depuis — voir [Professionnels](../features/professionals.md).

:::note[`/feed` est le flux du blog, et jamais un fil social]
C’est le **flux public et lisible du blog** — la version à lire de `/feed.xml`. La communauté, à l’adresse `/community`, demande un compte et a son propre fil de publications de groupe ; elle n’utilise pas `/feed`.
:::

Les quatre adresses juridiques sont citées dans la fiche Google Play et dans le formulaire sur la sécurité des données. Une erreur 404 sur `/privacy` ou `/delete-account` est une infraction aux règles, et non un simple lien cassé : c’est pourquoi elles figurent ici, et non dans une liste de souhaits.

## Une page de fonction continue de décrire une fonction \{#a-feature-page-keeps-describing-a-feature}

La reconstruction a réuni certains écrans qui faisaient double emploi. Dans ce cas, la page de la fonction répond toujours et décrit toujours ce que vous pouvez faire — elle indique le nouvel emplacement au lieu de l’ancien.

## Redirections \{#redirects}

Vingt et une adresses de base, toutes redirigées de façon permanente. Les quatre anciennes adresses de calculateurs redirigent aussi sous chacun des neuf préfixes de langue.

### Vers ZTools \{#out-to-ztools}

| Depuis | Vers |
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

### Vers l’écran qui les remplace \{#in-to-the-screen-that-replaced-them}

| Depuis | Vers |
|---|---|
| `/data-deletion` | `/delete-account` |
| `/tools/calorie-counter` | `/health/calories` |
| `/tools/fasting-tracker` | `/health/fasting` |
| `/tools/sleep-tracker` | `/health/sleep` |
| `/tools/step-counter` | `/health/steps` |
| `/features/health-tracking` | `/features/health-tracking-vitals` |

La cible d’une redirection peut changer si l’écran qu’elle vise change de place. La redirection elle-même n’est jamais supprimée.

## Fichiers à la racine \{#files-at-the-root}

`sitemap.xml` · `feed.xml` · `robots.txt` · `llms.txt` · `llms-full.txt` · `ai.txt` · `pricing.txt` · `humans.txt`

Le plan du site et le flux sont **générés à la compilation** à partir du registre des routes, et non tenus à la main : ils ne peuvent donc pas s’écarter de ce que le site sert réellement. Dans l’application 2.x, les deux étaient écrits à la main, et ils s’en étaient écartés.

`robots.txt` autorise nommément les robots d’IA — GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Claude-User, anthropic-ai, PerplexityBot, Perplexity-User, Google-Extended, Applebot, Amazonbot, CCBot et Bytespider — et leur donne aussi les règles des adresses privées, car un robot suit son propre groupe et ignore le groupe général.

## Pourquoi les adresses ne correspondent pas aux domaines \{#why-the-addresses-do-not-match-the-areas}

`/health/mood-journal` est dans le domaine Esprit et `/health/menopause` dans Étapes de la vie. Le préfixe se trompe de domaine, et il reste ainsi volontairement — voir [Les sept domaines](../domains/overview.md#why-the-addresses-do-not-match-the-areas).

## Ce qui n’est pas dans la liste \{#not-in-the-list}

`/search` est volontairement absent du plan du site et marqué `noindex`. C’est un écran du compte qui porte sur les entrées d’une seule personne : un robot n’a rien à y trouver, et une page de recherche dans un index de recherche invite à la sonder.
