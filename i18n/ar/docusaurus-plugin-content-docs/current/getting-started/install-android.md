---
title: "تثبيت LifeWell على Android"
description: "LifeWell على Android نسخة Capacitor من التطبيق نفسه. يُثبَّت من Google Play مع تسجيل الدخول عبر Google، والسجل هو نفسه الذي تقرؤه نسخة الويب."
keywords: [lifewell android, google play, تطبيق capacitor, تثبيت lifewell android]
topics: [getting-started, android]
sidebar_position: 2
sidebar_label: "التثبيت على Android"
---

# التثبيت على Android \{#install-on-android}

تطبيق Android هو نسخة الويب نفسها داخل غلاف Capacitor. يقرأ السجل نفسه ويستخدم الحساب نفسه، فما كُتب على الهاتف موجود على الحاسوب المحمول، والعكس صحيح.

## الحصول عليه \{#getting-it}

[LifeWell على Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.lifewell)

| | |
|---|---|
| معرّف التطبيق | `com.aoneahsan.lifewell` |
| أدنى إصدار من Android | **Android 9 (API 28)** |
| سلسلة الإصدارات التي تغطيها هذه الوثائق | **‎3.x** |

لا يمكن تثبيته على جهاز أقدم من Android 9. هذا الحد إعداد في بناء التطبيق لا سياسة، ونذكره هنا لأن Play تخفي صفحة التطبيق بدلًا من توضيح السبب.

## ما تضيفه نسخة Android \{#what-the-android-build-adds}

- **تذكيرات الجهاز المدعومة.** يمكن أن تصل تذكيرات الأحداث والعافية عبر Android عند السماح بإشعارات الجهاز، حتى والتطبيق مغلق. أما تنبيهات الجرعات التي حان موعدها فتبقى في صندوق الوارد في LifeWell. التفاصيل في [التذكيرات](../features/reminders.md).
- **تسجيل الدخول وحفظ الجلسة عبر النظام.** تُحفظ الجلسة في مخزن مفاتيح النظام، لا في تخزين المتصفح.
- **تسجيل الموقع**، ويبقى متوقفًا إلى حين تفعيله، وزر **جهات الاتصال** بجانب كل خانة رقم هاتف.

القائمة كاملة في صفحة [Android](../platforms/android.md#what-the-android-build-adds).

## ما لا يطلبه \{#what-it-does-not-ask-for}

يصرّح التطبيق بمجموعة صغيرة من الأذونات عن قصد، وكل منها موضّح داخل التطبيق في `/permissions`. لا شيء يطلب الرسائل النصية أو سجل المكالمات، ولا تُطلب جهات الاتصال إلا عند الضغط على «جهات الاتصال» بجانب رقم هاتف، ولا يطلب نظام التذكيرات إذن المنبه الدقيق أبدًا: تُجدول التذكيرات بوقت تقريبي عن قصد، لأن Google تخصص الوقت الدقيق للمنبهات والتقاويم.

الجدول كاملًا في صفحة [Android](../platforms/android.md#permissions).

## التحديث \{#updating}

يوفر Google Play التحديثات الأصلية للتطبيق. ويمكن للنسخ المتوافقة أيضًا أن تتلقى حزم Native Update موقّعة لملفات الويب. ويخبرك تنبيه الإصدار داخل التطبيق عندما يلزم التحديث إلى إصدار أحدث. التفاصيل في [التحديثات عبر الهواء](../platforms/android.md#over-the-air-updates).
