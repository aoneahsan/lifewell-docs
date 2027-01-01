---
slug: connect-lifewell-to-other-apps
title: "日历订阅源、API、MCP 和 Webhook"
authors:
  - name: "LifeWell 团队"
    title: "开发和维护 LifeWell 的团队"
    url: https://lifewellapp.com
    image_url: /img/icon-robin.svg
topics: [lifewell, release]
description: "2026年11月19日起，您的 LifeWell 记录可以连到其他应用：日历订阅源、API 访问密钥、给 AI 助手的 MCP 和 Webhook。"
---

2026年11月19日，LifeWell 开通了四种方式，让应用外面的程序可以接触您的记录，同时推出两步验证来保护它。每一种都一直关着，直到您开启；关闭也都在同一个页面上。

{/* truncate */}

## 四扇门，每一扇都由您来开

四种都在**设置 → 其他应用**里。

- **日历订阅源**：一个只读的地址，由您的日历应用来订阅，LifeWell 的事项就和您这一周的其他安排一起，出现在 Google 日历、Apple 日历或 Outlook 里。日历应用不能更改它们。见[日历订阅源](/developers/calendar-feeds)。
- **访问密钥和 API**：您自己创建的一个密钥，权限由您勾选，到什么时候为止由您决定；有了它，脚本就能通过 `/v1` API 读取或更改您的记录。一份 OpenAPI 文件写明了每一条路由。见 [LifeWell API](/developers/api)。
- **通过 MCP 连接的 AI 助手**：Claude、ChatGPT、Claude Code 或 Cursor 可以在您要求的时候，读取和更改您的记录。您登录 LifeWell，在连接页面上选择它可以做什么；删除会一直等着，直到您在 LifeWell 里确认。见[连接 AI 助手](/developers/mcp)。
- **Webhook**：您的记录每次有变化，就向您自己的一个地址发送一条带签名的消息；您的服务器没有响应，就在一天多的时间里反复重试。见 [Webhook](/developers/webhooks)。

## 两步验证

开启两步验证后，您用 Google 登录完，还要输入验证器应用里的六位验证码，所以有人进了您的 Google 账户，也还是打不开您的记录。对您来说，它可开可不开；对每一位使用管理面板的人，它是必需的。在**设置 → 安全**里开启；[两步验证](/developers/two-step-sign-in)一步一步讲了怎么做。

这四种方式的每一次变更，都从新到旧列在[开发者更新记录](/developers/changelog)里。
