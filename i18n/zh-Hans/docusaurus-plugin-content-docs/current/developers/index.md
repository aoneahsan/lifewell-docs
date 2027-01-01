---
title: 把 LifeWell 连接到其他应用
description: "LifeWell 之外的东西，有四种办法接触您的记录：日历订阅源、访问密钥、通过 MCP 的 AI 助手和 Webhook，每一种都由您亲手打开。"
keywords: [把 lifewell 连接到其他应用, lifewell api, lifewell mcp, lifewell webhook, lifewell 日历订阅源]
topics: [developers, api]
sidebar_position: 1
last_update:
  date: 2026-12-26
  author: LifeWell 团队
---

# 把 LifeWell 连接到其他应用

LifeWell 之外，有四样东西可以接触您的记录，各走各的门：**日历应用**通过订阅源，**脚本**通过访问密钥，**AI 助手**通过 MCP，**别的应用**通过 Webhook。每一扇门都由您在**设置 → 其他应用**里打开，也都能在同一个页面上再关上。

## 这有什么用？

多半是为了一个平常的愿望：不打开 LifeWell，也看得到 LifeWell 里的内容。您的家谱，显示在另一个您本来就在用的应用里。您的预约，就在手机的日历里，挨着工作会议，而不是在第二个日历里，还得记着去看。

## 我需要哪一扇门？

| 您想 | 用 | 它可以 | 从这里开始 |
|---|---|---|---|
| 把 LifeWell 的日历放进 Google 日历、Apple 日历或 Outlook | 日历订阅源 | 读取您的日历，别的都不行 | [日历订阅源](./calendar-feeds.md) |
| 用自己的代码读取或更改您的记录 | 访问密钥和 API | 您创建密钥时勾选的 | [身份验证](./authentication.md)，然后是 [API](./api.md) |
| 向 Claude、ChatGPT、Claude Code 或 Cursor 问您的记录 | MCP 服务器 | 您在连接页面上勾选的 | [AI 助手（MCP）](./mcp.md) |
| 一有变化，就告诉另一个应用 | Webhook | 接收事件，别的什么都读不到 | [Webhook](./webhooks.md) |

## 不管用哪一扇门，有什么是不变的？

- **您不打开，就什么都没有打开。** 新账户上没有密钥、订阅源、连接或 Webhook。
- **删除从来不会顺带给。** 删除是单独的一项权限，您不勾选就没有。带有它的密钥，删内容时马上就删；而应用或 AI 助手，在您到 LifeWell 里确认之前，什么都删不了。
- **谁进得来，您都看得到。** 设置 → 其他应用列出每一个密钥、已连接的应用、Webhook 和订阅源，并写明每个密钥和每个应用上次是什么时候使用的。
- **您的记录仍然只是您的。** 每一个请求都以您的身份来回答，用的就是决定您在应用里能看到什么的那些规则。什么都碰不到别人的记录。

两步验证保护着这一切：开启之后，创建密钥、再次显示密钥，或让应用更改什么，都需要您手机上的验证码。见[两步验证](./two-step-sign-in.md)。

## 有什么改动？

API、MCP 服务器、Webhook 和订阅源的每一处改动，都列在[开发者更新记录](./changelog.md)里。
