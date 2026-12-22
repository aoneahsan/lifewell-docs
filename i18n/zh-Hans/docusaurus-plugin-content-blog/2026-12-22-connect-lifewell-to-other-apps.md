---
slug: connect-lifewell-to-other-apps
title: "日历订阅源、API、MCP 与 Webhook"
authors:
  - name: "LifeWell 团队"
    title: "开发和维护 LifeWell 的团队"
    url: https://lifewell.aoneahsan.com
    image_url: /img/logo.svg
topics: [lifewell, release]
description: "自 2026 年 11 月 19 日起，您的 LifeWell 记录可以连接其他应用：日历订阅源、用于 API 的访问令牌、面向 AI 助手的 MCP 服务器，以及 Webhook。"
---

2026 年 11 月 19 日，LifeWell 开启了让应用之外的程序访问您记录的四种方式，同时推出了保护记录的两步登录。在您开启之前，它们都不会生效，每一种也都在同一个页面关闭。

{/* truncate */}

## 四扇门，都由您来开

四种方式都在**设置 → 其他应用**中。

- **日历订阅源。** 一个只读地址，由您的日历应用订阅，让 LifeWell 的事件和您这一周的其他安排一起出现在 Google 日历、Apple 日历或 Outlook 里。日历应用无法修改它们。[日历订阅源](/developers/calendar-feeds)。
- **访问令牌与 API。** 您自己创建的令牌，权限和到期日由您决定，让脚本通过 `/v1` API 读取或修改您的记录。OpenAPI 文件描述了每一条路由。[LifeWell API](/developers/api)。
- **通过 MCP 连接的 AI 助手。** Claude、ChatGPT、Claude Code 或 Cursor 可以在您要求时读取和修改您的记录。您登录 LifeWell，并在授权页面选择它能做什么；删除会先请您确认。[连接 AI 助手](/developers/mcp)。
- **Webhook。** 每当记录有变化，就向您自己的地址发送一条签名消息；如果服务器没有响应，会重试一天多。[Webhook](/developers/webhooks)。

## 两步登录

两步登录会在您用 Google 登录后，再要求输入验证器应用中的六位数字代码，所以即使有人进入了您的 Google 账号，也打不开您的记录。它对您是可选的，对每一位管理后台的人是必需的。在**设置 → 安全**中开启；[两步登录](/developers/two-step-sign-in)说明了具体步骤。

这四扇门的每一次变更都按从新到旧列在[开发者更新日志](/developers/changelog)中。
