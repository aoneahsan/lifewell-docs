---
title: "الأدوات والحاسبات"
description: "يحفظ LifeWell سجلاتك الصحية والعائلية ويحيل إلى الحاسبات المنفردة في ZTools، وهو موقع منفصل تتم صيانته. والعناوين القديمة للحاسبات تحوّل إليه مباشرة."
keywords: [أدوات lifewell, حاسبات صحية, حاسبة مؤشر كتلة الجسم, مؤقت الفترات, نمو الطفل]
topics: [features, tools]
sidebar_position: 11
---

# الأدوات والحاسبات \{#tools-and-calculators}

صفحة [`/tools`](https://lifewell.aoneahsan.com/tools) دليل. معظم أدواتها موجودة على [ZTools](https://ztools.zaions.com)، وهو موقع منفصل لحاسبات لا تحفظ سجلاً، وتنقلك البطاقة إلى الأداة هناك.

هذا مقصود. لا نعيد بناء حاسبة موجودة في مكان يُصان بالفعل.

## ما يعمل داخل LifeWell \{#what-runs-inside-lifewell}

يحتفظ LifeWell بالسجلات الصحية والعائلية التي تختار حفظها. يستخدم مخطط نمو الطفل بيانات منظمة الصحة العالمية المرجعية ضمن سجل الطفل المحفوظ. ويبقى متصفح أسماء الأطفال العام هنا أيضًا.

## ما انتقل إلى خارج التطبيق \{#what-moved-out}

تعيد أربعة عناوين سابقة لحاسبات LifeWell التوجيه نهائيًا إلى ZTools:

| ZTools | URL |
|---|---|
| [نسبة الخصر إلى الورك](https://ztools.zaions.com/waist-hip-ratio-calculator) | `waist-hip-ratio-calculator` |
| [نمو الطفل](https://ztools.zaions.com/child-growth-percentile-calculator) | `child-growth-percentile-calculator` |
| [زيادة الوزن](https://ztools.zaions.com/pregnancy-weight-gain-calculator) | `pregnancy-weight-gain-calculator` |
| [مؤقت الفترات](https://ztools.zaions.com/workout-timer) | `workout-timer` |

وتعيد عناوين الحاسبات الأقدم التوجيه إلى ZTools. تنتقل أربعة عناوين سجلات قديمة إلى صفحاتها المحفوظة داخل LifeWell: `/tools/calorie-counter` → `/health/calories`، و`/tools/fasting-tracker` → `/health/fasting`، و`/tools/sleep-tracker` → `/health/sleep`، و`/tools/step-counter` → `/health/steps`.

العقد الكامل في [العناوين التي لا تتغير](../reference/addresses.md#redirects).

## `/health-tools`

يفهرس [`/health-tools`](https://lifewell.aoneahsan.com/health-tools) السجلات الصحية التي يمكنك حفظها في LifeWell.

:::note[أُزيلت أرقام الشعبية]
كانت نسخة 2.x تعرض بجانب كل أداة رقماً لحجم البحث، مثل *3.2M*، وترتب القائمة بناء عليه. لم تكن لهذه الأرقام مصادر؛ اختُلقت. أُزيلت من 3.0.0، وصار الترتيب مبنياً على معلومات فعلية.
:::

## المؤقتات داخل التطبيق \{#timers-inside-the-app}

`/health/workout-timer` والجلسات الموجهة ضمن [الذهن](../domains/mind.md#guided-sessions) جزء من التطبيق لا من دليل الأدوات، لأنها تكتب في سجلك، خلافاً للأدوات.
