---
title: Endereços que não mudam
description: "Os noventa e seis endereços públicos do LifeWell fixados na reconstrução ainda respondem, outros quarenta e quatro vieram depois, e links antigos abrem."
keywords: [urls LifeWell, links permanentes, redirecionamentos, mapa do site, endereços fixos]
topics: [reference, seo]
sidebar_position: 2
---

# Endereços que não mudam

Noventa e seis endereços públicos em [lifewellapp.com](https://lifewellapp.com) foram fixados na reconstrução, e todos ainda respondem: noventa e dois como a página que sempre foram, quatro calculadoras antigas como redirecionamento permanente. Outros quarenta e quatro vieram depois e estão fixados do mesmo modo: `/features/professionals`, `/changelog`, `/how-lifewell-works`, `/apps`, `/verify-license`, `/compare` com suas trinta e duas comparações e `/white-label` com cinco páginas dentro dele.

Eles são fixos porque já são públicos: estão nos índices dos buscadores, em aplicativos instalados ou em links de lugares que não controlamos. **A reconstrução muda o código, não os contratos.**

## O que há nos noventa e seis

| Grupo | Quantidade | Exemplos |
|---|---|---|
| Páginas públicas principais | 9 | `/` · `/features` · `/about` · `/contact` · `/get-involved` · `/support` · `/sitemap` · `/blog` · `/feed` |
| Publicações do blog | 47 | `/blog/<slug>` |
| Páginas de recursos | 28 | `/features/<slug>` |
| Ferramentas | 5 | O grupo original de ferramentas inclui `/tools` e quatro endereços que agora redirecionam para o ZTools. |
| Páginas independentes | 3 | `/baby-names` · `/blood-donors` · `/health-tools` |
| Páginas legais e de conformidade | 4 | `/privacy` · `/terms` · `/delete-account` · `/permissions` |

O diretório de profissionais em si é uma tela de dentro da conta, em `/professionals`, e não é indexado. A página pública do recurso, em `/features/professionals`, é um dos quarenta e quatro endereços que vieram depois; veja [Profissionais](../features/professionals.md).

:::note[`/feed` é o feed do blog, e nunca um feed social]
Ele é o **feed público e legível do blog**, a versão para pessoas do arquivo `/feed.xml`. A área `/community`, dentro da conta, tem o próprio feed com as publicações dos grupos; ela não usa `/feed`.
:::

Os quatro endereços legais são citados na página do Google Play e no formulário de segurança dos dados. Um 404 em `/privacy` ou `/delete-account` é uma violação das políticas, e não um link quebrado; por isso eles estão nesta lista, e não em uma lista do que seria bom ter.

## Uma página de recurso continua descrevendo um recurso

A reconstrução juntou algumas telas duplicadas. Onde isso aconteceu, a página do recurso continua no ar e continua descrevendo o que você pode fazer; ela só aponta para o lugar novo, e não para o antigo.

## Redirecionamentos \{#redirects}

Vinte e um endereços de base, todos permanentes. Os quatro caminhos das calculadoras retiradas também redirecionam em cada um dos nove prefixos de idioma.

### Para fora, para o ZTools

| Origem | Destino |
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

### Para dentro, para a tela que os substituiu

| Origem | Destino |
|---|---|
| `/data-deletion` | `/delete-account` |
| `/tools/calorie-counter` | `/health/calories` |
| `/tools/fasting-tracker` | `/health/fasting` |
| `/tools/sleep-tracker` | `/health/sleep` |
| `/tools/step-counter` | `/health/steps` |
| `/features/health-tracking` | `/features/health-tracking-vitals` |

O destino de um redirecionamento pode mudar se a tela por trás dele mudar. O redirecionamento em si nunca é excluído.

## Arquivos na raiz

`sitemap.xml` · `feed.xml` · `robots.txt` · `llms.txt` · `llms-full.txt` · `ai.txt` · `pricing.txt` · `humans.txt`

O mapa do site e o feed são **gerados a cada nova versão do site** a partir do registro de rotas, e não mantidos à mão, então não podem se afastar do que o site de fato oferece. No aplicativo 2.x, os dois eram escritos à mão e já tinham se afastado.

O `robots.txt` permite os robôs de IA pelo nome (GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Claude-User, anthropic-ai, PerplexityBot, Perplexity-User, Google-Extended, Applebot, Amazonbot, CCBot e Bytespider) e também dá a eles as regras das rotas privadas, porque um robô obedece ao próprio grupo e ignora o grupo geral.

## Por que os endereços não correspondem às áreas \{#why-the-addresses-do-not-match-the-areas}

`/health/mood-journal` fica na área Mente, e `/health/menopause` fica em Fases da vida. O prefixo está errado quanto à área, e continua errado de propósito; veja [As sete áreas](../domains/overview.md#why-the-addresses-do-not-match-the-areas).

## O que não está na lista

`/search` fica fora do mapa do site e leva a marca `noindex` de propósito. É uma página de dentro da conta, sobre os registros de uma única pessoa: não há nada ali para um robô, e uma página de busca dentro de um índice de busca é um convite a sondagens.
