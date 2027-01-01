---
title: "Webhooks: أحداث موقّعة إلى خادمك"
description: "تخبر Webhooks خادمك عندما يتغيّر شيء في سجلك على LifeWell، موقّعة وفق Standard Webhooks، مع إعادة المحاولة ما يزيد قليلًا على يوم، وشيفرة نموذجية."
keywords: [lifewell webhooks, standard webhooks, التحقق من توقيع webhook, إعادة محاولة webhook]
topics: [developers, webhooks]
sidebar_position: 5
last_update:
  date: 2026-12-26
  author: فريق LifeWell
sidebar_label: "Webhooks"
---

# Webhooks \{#webhooks}

Webhook من LifeWell هو طلب `POST` موقّع إلى عنوان تابع لك، يُرسل عندما يتغيّر شيء في سجلك. من **الإعدادات ← التطبيقات الأخرى ← Webhooks**، يُختار **إضافة عنوان**، ويُحدد ما ينبغي إبلاغه به، ثم يُتحقق من التوقيع في كل طلب للتأكد من أنه صادر من LifeWell. ويرسل إليك LifeWell بريدًا كلما أُضيف عنوان.

## ما الأحداث الموجودة؟ \{#which-events-are-there}

تُسمّى الأحداث باسم جزء من سجلك وما حدث له، مثل `person.created` أو `event.deleted`. وتُحدد جزءًا جزءًا (الأشخاص، والمواعيد، والذكريات، والملاحظات، وقوائم التسوق، وقياساتك، والأدوية، ومراحل نمو الطفل)، لما يُضاف أو يُغيَّر أو يُحذف. وتذكر نسخة Markdown من [ملف OpenAPI](./api.md#where-is-the-full-reference) كل حدث إلى جانب الجزء الخاص به؛ ولا تكرر هذه الصفحة القائمة، فلا يمكن أن تتأخر عنها.

وهناك حدث موجود دائمًا: `webhook.test`، ويُرسل عند الضغط على **إرسال رسالة اختبار**.

## ما العناوين المقبولة؟ \{#which-addresses-are-accepted}

- `https://` فقط، على المنفذ 443 أو 8443، دون اسم مستخدم أو كلمة مرور في العنوان.
- لا يُقبل أبدًا عنوان خاص أو محلي: `localhost` أو `127.0.0.1` أو `10.x.x.x` أو `192.168.x.x` أو عناوين الارتباط المحلي، أو اسم يؤدي إلى أي منها. ويجري الفحص عند حفظ العنوان، ومجددًا قبل كل إرسال. ولا تُتبع التحويلات، فالعنوان المطلوب هو الذي يرد عليه خادمك نفسه.
- لدى خادمك 10 ثوانٍ للرد.

## ماذا يحمل الطلب؟ \{#what-does-a-request-carry}

المحتوى بصيغة JSON وفيه ثلاثة حقول: `type`، وهو اسم الحدث، و`timestamp`، وهو وقت حدوثه، و`data`. ويحمل `data` في معظم الأجزاء الحقول نفسها التي ترسلها الواجهة. أما في قياساتك والأدوية، وفي كل ما حُذف، فلا يحمل إلا `id`.

يتبع LifeWell مواصفة [Standard Webhooks](https://www.standardwebhooks.com/). ولكل طلب ثلاث ترويسات:

| الترويسة | ما تحمله |
|---|---|
| `webhook-id` | معرّف الحدث. ويبقى هو نفسه في كل إعادة محاولة، فبه يمكن تجاهل التكرار |
| `webhook-timestamp` | وقت الإرسال، بالثواني منذ 1970 |
| `webhook-signature` | `v1,` ثم توقيع HMAC-SHA256 بترميز base64؛ وقد يوجد أكثر من توقيع، تفصل بينها مسافات |

يبدأ سر التوقيع بالأحرف `whsec_`. ولا يمكنك رؤيته مجددًا إلا وفق [قاعدة الدقائق العشر](./authentication.md#can-i-see-a-token-again) نفسها المطبقة على المفتاح. وينشئ **استبدال السر** سرًا جديدًا ويوقّع بالاثنين لمدة 24 ساعة، فيظل الخادم الذي يقبل أيًا منهما يعمل أثناء الانتقال إلى الجديد.

## كيف أتحقق من طلب؟ \{#how-do-i-verify-a-request}

يكون التحقق قبل التحليل، بالبايتات نفسها كما وصلت. فمحتوى JSON الذي جرى تحليله ثم إعادة كتابته لن يطابق توقيعه.

المكتبات أدناه هي مكتبات Standard Webhooks: `standardwebhooks` بالإصدار 1.3.0 على npm وPyPI، و`standard-webhooks/standard-webhooks` بالإصدار 1.3.0 على Packagist، حسب المراجعة في 19 نوفمبر 2026.

### Node

```js
import { Webhook } from 'standardwebhooks';

const wh = new Webhook(process.env.LIFEWELL_WEBHOOK_SECRET);   // whsec_… قيمة السر

app.post('/hooks/lifewell', express.raw({ type: 'application/json' }), (req, res) => {
  let event;
  try {
    event = wh.verify(req.body, req.headers);                  // خطأ إذا كان التوقيع غير صحيح أو الوقت قديمًا
  } catch {
    return res.sendStatus(400);
  }
  if (alreadyHandled(req.headers['webhook-id'])) return res.sendStatus(200);
  queue.add(event);                                            // رد سريع، والعمل لاحقًا
  res.sendStatus(200);
});
```

### Python

```python
from standardwebhooks.webhooks import Webhook
wh = Webhook(os.environ["LIFEWELL_WEBHOOK_SECRET"])
payload = wh.verify(request.get_data(), dict(request.headers))
```

### PHP

```php
$wh = new \StandardWebhooks\Webhook(getenv('LIFEWELL_WEBHOOK_SECRET'));
$payload = $wh->verify(file_get_contents('php://input'), getallheaders());
```

### أي لغة برمجة \{#any-language}

1. `secret = base64decode(whsec value without the "whsec_" prefix)`، أي قيمة السر دون بدايتها.
2. `signed = webhook-id + "." + webhook-timestamp + "." + raw body` (بالبايتات نفسها كما وصلت).
3. `expected = base64(HMAC_SHA256(secret, signed))`.
4. تُقارن `expected` بكل قيمة `v1,` في `webhook-signature`، بزمن ثابت؛ ويكفي أي تطابق.
5. يُرفض الطلب عندما يكون `|now − webhook-timestamp| > 300`.

## ماذا يحدث عندما لا يرد خادمي؟ \{#what-happens-when-my-server-does-not-answer}

أي رد `2xx` يُعدّ وصولًا. وأي شيء آخر، من رمز حالة مختلف أو تحويل أو انتهاء مهلة أو عنوان مرفوض، يُعدّ محاولة فاشلة، ويعيد LifeWell المحاولة وفق هذا الجدول:

| المحاولة | الإرسال |
|---|---|
| 1 | فورًا |
| 2 | بعد 5 ثوانٍ |
| 3 | بعد 5 دقائق |
| 4 | بعد 30 دقيقة |
| 5 | بعد ساعتين |
| 6 | بعد 5 ساعات |
| 7 | بعد 10 ساعات |
| 8 | بعد 10 ساعات |

الرسالة التي استنفدت المحاولات الثماني كلها توضع لها علامة **فشلت** وتبقى في القائمة، ويمكنك إرسالها مجددًا بنفسك. ويبقى العنوان مفعّلًا.

إذا لم يصل شيء طوال خمسة أيام، أو أجاب خادمك بأن العنوان لم يعد موجودًا، يوقفه LifeWell ويرسل إليك بالبريد آخر خطأ مع طريقة لإعادة تفعيله. ولا يُفقد شيء من سجلك. ويقول خادمك إن العنوان لم يعد موجودًا بالرمز `410 Gone`، وهذا يوقفه فورًا: وهو الرد المناسب عند إلغاء العنوان عن قصد.

## كيف أختبر، وكيف أعيد إرسال شيء؟ \{#how-do-i-test-and-replay}

- **إرسال رسالة اختبار** يرسل `webhook.test` إلى العنوان الآن.
- **ما أُرسل**، عند كل عنوان، يعرض كل رسالة: نتيجتها، ورقم محاولتها، ورد خادمك، والوقت الذي استغرقته، وموعد المحاولة التالية. وتتجدد القائمة مع خروج الرسائل، دون إعادة تحميل.
- **إعادة الإرسال** ترسل رسالة واحدة مجددًا، مع `webhook-id` نفسه.
- **إيقاف مؤقت** يوقف الإرسال إلى عنوان إلى حين الضغط على **استئناف**. وما يتغيّر في تلك الأثناء لا يُرسل بعدها، وكذلك ما تغيّر أثناء توقف العنوان.
