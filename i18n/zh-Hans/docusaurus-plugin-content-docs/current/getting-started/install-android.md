---
title: "在 Android 上安装 LifeWell"
description: "Android 版是用 Capacitor 打包的同一个 LifeWell。从 Google Play 安装，用 Google 登录，记录也是同一份。"
keywords: [lifewell android, google play, capacitor 应用, 安装 lifewell android]
topics: [getting-started, android]
sidebar_position: 2
sidebar_label: "在 Android 上安装"
---

# 在 Android 上安装

Android 应用和网页版是同一个应用，只是用 Capacitor 包了一层。它用同一个账户登录，读的也是同一份记录，所以您在手机上写下的，电脑上也有，反过来也一样。

## 在哪里获取

[Google Play 上的 LifeWell](https://play.google.com/store/apps/details?id=com.aoneahsan.lifewell)

| 项目 | 内容 |
|---|---|
| 应用 ID | `com.aoneahsan.lifewell` |
| 最低 Android 版本 | **Android 9（API 28）** |
| 这份文档所讲的版本系列 | **3.x** |

低于 Android 9 的设备装不了。这条底线是构建时的设置，不是什么政策；写在这里，是因为 Play 只会把应用页面藏起来，不会说明原因。

## Android 版多了什么 \{#what-the-android-build-adds}

- **支持的设备提醒**：您允许设备通知之后，事项提醒和工间休息提醒可以由 Android 送达，应用关着的时候也一样。到点的服药提示留在 LifeWell 收件箱里。见[提醒](../features/reminders.md)。
- **原生登录和会话存储**：会话保存在系统的密钥库里，而不是浏览器的存储里。
- **位置记录**，在您开启之前一直关着；还有每个电话号码旁边的**联系人**按钮。

完整的清单见 [Android](../platforms/android.md#what-the-android-build-adds)。

## 它不会要求什么

应用声明的权限很少，这是有意为之，每一项都在应用里的 `/permissions` 页面说明。它不要求短信或通话记录；只有您点击电话号码旁的“联系人”时，才会请求联系人权限；提醒功能从不请求精确闹钟权限。提醒有意安排得不那么准点，因为 Google 把精确闹钟留给闹钟和日历应用。

全部权限的表格见 [Android](../platforms/android.md#permissions)。

## 更新

应用本身的更新由 Google Play 提供。兼容的安装版本还能收到经过签名的 Native Update 更新包，更新其中的网页部分。较新的版本要求更新时，应用里的版本通知会告诉您。见 [OTA 更新](../platforms/android.md#over-the-air-updates)。
