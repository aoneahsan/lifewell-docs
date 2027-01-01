---
id: intro
title: "LifeWell：生活中的人和时刻，都在一处"
description: "LifeWell 把您生活中的人和时刻，收在一处：家人和朋友、您了解的他们、回忆和计划。网页和 Android 都能用。"
keywords: [lifewell, 生活记录, 家谱, 人物, 回忆, 家人和朋友, android 应用]
topics: [overview, getting-started]
slug: /intro
sidebar_position: 1
sidebar_label: "LifeWell"
---

# LifeWell

**把您生活中的人和时刻收在一处，也收下围绕着他们的一切。**

LifeWell 把您生活中的人和时刻，收在一处。从您自己开始，加上对您重要的人，记下您了解的他们，还有一起度过的时刻。LifeWell 里的其他一切，都是为了帮您把日子过好。

LifeWell 不是健康记录工具。健康只是围在您生活中这些人身边的一个领域，不是这款应用的重点。

## 七个领域，您在中间

| 领域 | 里面有什么 |
|---|---|
| [人物](./domains/people.md) | 家庭与工作、家谱、与您建立连接的人、群组和聊天 |
| [回忆](./domains/memories.md) | 照片和视频、让它们看得懂的说明文字、回忆、剪贴簿 |
| [日常](./domains/everyday.md) | 日历、预约、笔记、保存的地点、提醒、购物清单 |
| [分享](./domains/sharing.md) | 您让别人看到了什么：链接、亲友分享，还有收到的回复 |
| [健康](./domains/health.md) | 生命体征、用药、饮食、运动、睡眠、健康状况、化验结果 |
| [身心](./domains/mind.md) | 日记、跟着做的练习、心情、感恩记录、呼吸练习 |
| [人生阶段](./domains/stages.md) | 生理周期、易孕期、更年期、孩子的头几年 |

**关于您**不在这七个领域里。它是您的账户：个人资料、方案、设置，还有管理上面这一切的地方。

七个领域里，有六个可以[关闭](./domains/overview.md#switching-an-area-off)。关闭，就是安静下来：菜单不再列出它，您记下的都留着，直接去哪个页面也照样打得开。分享没有开关，因为您让别人看到了什么，必须一直让您自己看得见。

## 在哪里能用

| 平台 | 说明 |
|---|---|
| 网页 | 用任何较新的浏览器打开 [lifewellapp.com](https://lifewellapp.com) |
| Android | 同一个应用，用 Capacitor 打包，见 [Android](./platforms/android.md) |
| iOS | [2026年7月16日已移除](./platforms/ios.md)。背后没有 Apple 开发者账户 |
| 浏览器扩展 | [没有发布](./platforms/browser-extension.md)。没有可以安装的东西 |

## 关于您的记录，实情是这样

- **几种快速记录可以先在您的设备上等着**。**离线时继续记录**开着的时候，饮水、心情、步数、生理周期的一天和健康状况的一次发作，会在恢复联网后发送。其他页面离线时会暂停。
- **照片和文件存到您自己的 Google Drive**，所用权限只能访问 LifeWell 创建的文件。见[您的记录存在哪里](./your-data/where-it-lives.md)。
- **您可以导出选定的日期范围**：在应用里导出 JSON 或 CSV 格式的记录，或 PDF 摘要。每次导出，每张表最多 5,000 行。文件的格式，[逐个字段都有说明](./reference/export-format.md)。
- **您可以删除现有账户，也可以只删除其中一个领域**，应用会说明那个领域里有多少条记录。加密的手动备份可能还留有更早的副本，直到备份轮换掉，隐私页面里有说明。

## 版本

这份文档讲的是 **LifeWell 3.x** 应用。它由发布过的 2.x 版本重做而成，用的是新的后端。

:::warning[从 2.x 升级到 3.0.0，记录重置过]
后端整个换掉了，没有迁移路径。从 2.x 直接升级到 3.0.0，旧的记录没有跟过来。做这个决定时，应用还没有真正的用户；它一直写在这里，因为对打开应用的人来说，有意的重置和严重的故障，看起来可能是一样的。
:::

## 接下来看哪里

- 安装：[网页](./getting-started/install-web.md) · [Android](./getting-started/install-android.md)
- 然后：[首次使用](./getting-started/first-run.md)、[简短导览](./getting-started/tour.md)，还有[页面导览和“LifeWell 怎么用”](./getting-started/tours-and-walkthrough.md)
- 如果您是为自己的记录而来：[导出](./your-data/export.md) · [删除](./your-data/delete.md) · [导出文件的格式](./reference/export-format.md)
- 想把 LifeWell 连到日历应用、脚本或 AI 助手：[开发者](./developers/index.md)
