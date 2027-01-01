---
title: टूल और कैलकुलेटर
description: "LifeWell आपका स्वास्थ्य और परिवार का रिकॉर्ड रखता है। एक बार काम आने वाले कैलकुलेटर ZTools पर हैं, जो एक अलग साइट है। पुराने पते भी वहीं ले जाते हैं।"
keywords: [lifewell टूल, स्वास्थ्य कैलकुलेटर, bmi कैलकुलेटर, इंटरवल टाइमर, बच्चे का विकास]
topics: [features, tools]
sidebar_position: 11
---

# टूल और कैलकुलेटर

[`/tools`](https://lifewellapp.com/tools) एक सूची है। उसके ज़्यादातर कार्ड LifeWell का कोई रिकॉर्ड खोलते हैं। जिन पर *ZTools पर* लिखा है, वे [ZTools](https://ztools.zaions.com) के कैलकुलेटर हैं, जो एक अलग साइट है, और कार्ड आपको वहीं ले जाता है। कार्डों के नीचे का लिंक उस साइट के सभी कैलकुलेटर तक ले जाता है।

यह जानबूझकर है। जो कैलकुलेटर कहीं पहले से है और जिसकी देखभाल हो रही है, उसे यहाँ दोबारा नहीं लिखा जाता।

## LifeWell के अंदर क्या चलता है \{#what-runs-inside-lifewell}

LifeWell स्वास्थ्य और परिवार का वह रिकॉर्ड रखता है जिसे आप सहेजना चाहें। बच्चे के विकास का चार्ट सहेजे हुए शिशु के रिकॉर्ड के अंदर WHO के आँकड़ों के साथ चलता है। बच्चों के नामों का सबके लिए खुला पेज भी यहीं है।

## क्या बाहर चला गया \{#what-moved-out}

LifeWell के कैलकुलेटर के चार पुराने पते अब हमेशा के लिए ZTools पर ले जाते हैं:

| टूल | URL |
|---|---|
| [कमर और कूल्हे का अनुपात](https://ztools.zaions.com/waist-hip-ratio-calculator) | `waist-hip-ratio-calculator` |
| [बच्चे का विकास](https://ztools.zaions.com/child-growth-percentile-calculator) | `child-growth-percentile-calculator` |
| [गर्भावस्था में वज़न बढ़ना](https://ztools.zaions.com/pregnancy-weight-gain-calculator) | `pregnancy-weight-gain-calculator` |
| [इंटरवल टाइमर](https://ztools.zaions.com/workout-timer) | `workout-timer` |

इनसे भी पुराने कैलकुलेटर पते अब भी ZTools पर ले जाते हैं। ट्रैकर के चार पुराने पते LifeWell में उनके सहेजे हुए रिकॉर्ड पर ले जाते हैं: `/tools/calorie-counter` → `/health/calories`, `/tools/fasting-tracker` → `/health/fasting`, `/tools/sleep-tracker` → `/health/sleep`, और `/tools/step-counter` → `/health/steps`।

पूरी सूची [जो पते नहीं बदलते](../reference/addresses.md#redirects) में है।

## `/health-tools`

[`/health-tools`](https://lifewellapp.com/health-tools) पर उन स्वास्थ्य रिकॉर्ड की सूची है जो LifeWell में रखे जा सकते हैं।

## ऐप के अंदर के टाइमर \{#timers-inside-the-app}

स्ट्रेचिंग, योग और पेल्विक फ़्लोर के साथ एक टाइमर आता है जो आपके लिए अभ्यास गिनता जाता है। ये अभ्यास और [मन](../domains/mind.md#guided-sessions) के साँस और ध्यान के सत्र ऐप का हिस्सा हैं, टूल की सूची का नहीं, क्योंकि ये आपके रिकॉर्ड में लिख सकते हैं और कैलकुलेटर नहीं लिखते।

`/health/workout-timer` का शीर्षक **वर्कआउट** है, और वह बाद का रिकॉर्ड है: क्या किया और कितना समय लगा। व्यायाम करते हुए सेट और आराम का समय गिनने के लिए ZTools का इंटरवल टाइमर है।
