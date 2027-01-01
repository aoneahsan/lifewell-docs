---
title: "网页版 LifeWell：浏览器和限制"
description: "在较新的 Chrome、Edge、Firefox 或 Safari 里使用，和 Android 是同一个账户；提醒、分享和离线会怎样。"
keywords: [lifewell 网页应用, 浏览器支持, 渐进式网页应用, pwa]
topics: [platforms, web]
sidebar_position: 1
sidebar_label: "网页版"
---

# 网页版

[lifewellapp.com](https://lifewellapp.com) 在浏览器里打开 LifeWell。Android 应用用的是同一个账户、同一份记录；通知和分享怎样运作，要看各个平台允许什么。

## 浏览器

Chrome、Edge、Firefox 和 Safari 的较新版本都可以。应用需要 JavaScript；公开页面没有它也能读。

## 网页版没有什么 \{#what-the-web-build-does-not-have}

有些操作，要看浏览器和操作系统：

- **应用关着也会到的设备提醒。** 您允许通知之后，支持的事项提醒和工间休息提醒由 Android 安排。关掉的浏览器标签页，送不来这种设备提醒。到点的用药提示，两边是一样的：都出现在 LifeWell 收件箱里。
- **系统的分享面板。** 在网页上分享[购物清单](../features/shopping-list.md)，打开的是应用自己的分享窗口，里面有明确的“复制到剪贴板”，不是系统的面板。
- **记录您去过哪里。** [位置历史](../features/maps.md#location-history)由 Android 应用记录。
- **从手机的联系人里选号码。** [联系人按钮](../domains/people.md#choosing-a-number-from-your-contacts)在 Android 应用里。

两个平台上，都是同一个账户、同一份保存好的记录。每项功能怎样送达、要什么权限，请看它自己的说明。

## 添加到主屏幕 \{#adding-it-to-a-home-screen}

多数浏览器会问您要不要安装；装了以后，会有一个图标，和一个没有地址栏的窗口。**设置 → 偏好设置**里，浏览器允许的话会有**安装 LifeWell**，还有在 iPhone 或 iPad 的 Safari 里要做的三步。它还是同一个网页应用，会自己更新到最新。

## 离线

断网时，网页应用会遮住当前的页面。开启**离线时继续记录**后，您可以选择让支持的快速记录先在这台设备上排队；记录的其余部分，仍然需要服务器。应用不缓存页面，没办法离线打开。见[离线与同步](../concepts/offline-and-sync.md)。

## 公开页面

有些地址完全不用账户就能看：[工具](../features/tools.md)、宝宝名字、献血者名录、博客、功能页面、产品对比、更新记录，以及四个法律页面。它们是普通的网页，本身就是真正的 HTML，不是加载之后才用 JavaScript 拼出来的，所以搜索引擎或 AI 爬虫读到的文字，和您读到的一样。
