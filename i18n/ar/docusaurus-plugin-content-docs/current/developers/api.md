---
title: "واجهة LifeWell البرمجية: REST وOpenAPI"
description: "واجهة LifeWell البرمجية من نوع REST: عنوان أساسي واحد، وصفحات بمؤشر فيها 20 صفًا افتراضيًا و50 على الأكثر، وملف OpenAPI يصف كل مسار."
keywords: [واجهة lifewell البرمجية, lifewell rest api, openapi, تقسيم صفحات api, next_cursor]
topics: [developers, api, reference]
sidebar_position: 3
last_update:
  date: 2026-12-26
  author: فريق LifeWell
sidebar_label: "واجهة LifeWell البرمجية"
---

# واجهة LifeWell البرمجية \{#the-lifewell-api}

واجهة LifeWell البرمجية (API) من نوع REST، ولها عنوان أساسي واحد. وكل مسار وحقل فيها موصوف في ملف OpenAPI تقرؤه الأدوات البرمجية، وذلك الملف، لا هذه الصفحة، هو المرجع. أما هذه الصفحة فتوضح مكانه، وطريقة قراءته، والقواعد التي يتبعها كل مسار.

## ما العنوان الأساسي؟ \{#what-is-the-base-address}

```text
https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1
```

الجزء `v1` في النهاية هو إصدار الواجهة. ويحتاج كل طلب إلى مفتاح وصول أو تطبيق مرتبط؛ التفاصيل في [المصادقة](./authentication.md). وتُستدعى الواجهة من نص برمجي أو من خادم: فالطلب القادم من صفحة في موقع آخر يُرفض.

```bash
curl -H "Authorization: Bearer $LIFEWELL_KEY" \
  https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/token
```

المسار `/v1/token` طلب أول جيد: فهو يذكر الصلاحيات التي يحملها المفتاح، ويمكن لأي مفتاح أن يطلبه. ومع الصلاحية `account:read`، يجيب `/v1/account` باسمك وخطتك ولغتك.

## أين المرجع الكامل؟ \{#where-is-the-full-reference}

| الملف | العنوان | أداة القراءة |
|---|---|---|
| OpenAPI 3.1، بصيغة JSON | [`/v1/openapi.json`](https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/openapi.json) | أي أداة OpenAPI:‏ Swagger UI أو Redocly أو Postman أو Insomnia، أو مولّد شيفرة العميل |
| المحتوى نفسه بصيغة Markdown، مع أحداث Webhook لكل جزء | [`/v1/openapi.md`](https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/openapi.md) | متصفح، أو محرر نصوص، أو مساعد ذكاء اصطناعي يُلصق فيه النص |

لا يحتاج أي منهما إلى مفتاح. ويُبنى كلاهما من المصدر نفسه الذي تُبنى منه الواجهة، فلا يمكن أن يصفا مسارًا غير موجود ولا أن يغفلا مسارًا موجودًا. ولا توجد في هذا الموقع صفحة لكل مورد؛ فالتفاصيل كلها في الملف.

## كيف أقرأ ملف OpenAPI؟ \{#how-do-i-read-the-openapi-file}

ثلاثة أجزاء منه تجيب عن معظم الأسئلة:

- **`paths`**: كل مسار، وطريقته، والصلاحية التي يحتاجها، وعوامل التصفية وطرق الترتيب التي تقبلها القائمة.
- **`components.schemas`**: كل حقل يمكن أن تحمله الإجابة، مع نوعه. والحقل غير المذكور هناك لا يُرسل أبدًا.
- **`components.securitySchemes`**: طريقتا الدخول: مفتاح وصول، وOAuth.

أجزاء سجلك التي تصل إليها الواجهة، وحقول كل منها، هي بالضبط ما يذكره الملف. وما غاب عنه لا يمكن الوصول إليه، بحكم التصميم.

## كيف يعمل تقسيم الصفحات؟ \{#how-does-pagination-work}

تُقسم كل قائمة إلى صفحات:

- **20 صفًا في الصفحة** افتراضيًا، و**50 على الأكثر**. ويحدد `limit` العدد.
- الصفحة التي بعدها المزيد تحمل `next_cursor` تحت `meta`. وتُرسل هذه القيمة باسم `cursor` للحصول على الصفحة التالية.
- في الصفحة الأخيرة تكون قيمة `next_cursor` هي `null`.

المؤشر علامة موضع، لا رقم صفحة، فالصف الذي يُضاف أثناء القراءة لا يزيح كل ما بعده بمقدار واحد.

## كيف أعيد المحاولة دون إضافة شيء مرتين؟ \{#how-do-i-retry-without-adding-something-twice}

بإرسال الترويسة `Idempotency-Key`، وهي أي نص فريد لا يزيد على 128 حرفًا، مع الطلب الذي يضيف شيئًا. وإذا لم تصل الإجابة، يُعاد إرسال الطلب نفسه بالمفتاح نفسه خلال 24 ساعة: فيعود السجل الأول، ولا يُضاف شيء مرتين. أما المفتاح نفسه مع محتوى مختلف فيُرفض بالرمز `409`.

## ماذا عن حدود معدل الطلبات والأخطاء؟ \{#what-about-rate-limits-and-errors}

هي نفسها في كل مسار، وتفاصيلها في صفحة [المصادقة](./authentication.md#what-are-the-rate-limits).
