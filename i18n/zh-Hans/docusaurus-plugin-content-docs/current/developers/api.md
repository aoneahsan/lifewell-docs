---
title: "LifeWell API：REST 和 OpenAPI"
description: "LifeWell 的 REST API：一个基础地址，用游标分页，默认每页 20 行，最多 50 行，还有描述每个路由的 OpenAPI 文件。"
keywords: [lifewell api, lifewell rest api, openapi, api 分页, next_cursor]
topics: [developers, api, reference]
sidebar_position: 3
last_update:
  date: 2026-12-26
  author: LifeWell 团队
sidebar_label: "LifeWell API"
---

# LifeWell API

LifeWell API 是一个 REST API，只有一个基础地址。它的每个路由、每个字段，都写在一个机器可读的 OpenAPI 文件里；要查细节，以那个文件为准，不是本页。本页告诉您它在哪里、怎样读，以及每个路由都遵守的规则。

## 基础地址是什么？

```text
https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1
```

末尾的 `v1` 是 API 的版本。每个请求都需要访问密钥或应用连接，见[身份验证](./authentication.md)。请从脚本或服务器调用它：从别的网站的页面发来的请求，会被拒绝。

```bash
curl -H "Authorization: Bearer $LIFEWELL_KEY" \
  https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/token
```

第一个请求，用 `/v1/token` 很合适：它告诉您这个密钥有哪些权限范围，任何密钥都可以问。有 `account:read` 这个权限范围，`/v1/account` 会返回您的姓名、方案和语言。

## 完整的参考在哪里？ \{#where-is-the-full-reference}

| 文件 | 地址 | 用什么来读 |
|---|---|---|
| OpenAPI 3.1，JSON | [`/v1/openapi.json`](https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/openapi.json) | 任何 OpenAPI 工具：Swagger UI、Redocly、Postman、Insomnia，或客户端代码生成器 |
| 同样的内容，用 Markdown 写成，并带有每个部分的 Webhook 事件 | [`/v1/openapi.md`](https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/openapi.md) | 浏览器、文本编辑器，或粘贴给 AI 助手 |

两个都不需要密钥。它们和 API 本身由同一份源代码生成，所以写不出不存在的路由，也漏不掉存在的。本站没有给每类资源单独做页面，细节都在文件里。

## 怎样读 OpenAPI 文件？

多数问题，看其中三个部分就有答案：

- **`paths`**：每个路由、它的方法、需要哪个权限范围，以及列表接受哪些筛选和排序。
- **`components.schemas`**：响应可能带有的每个字段和它的类型。没有列在那里的字段，从不发送。
- **`components.securitySchemes`**：两种进来的方式，访问密钥和 OAuth。

API 能接触您记录的哪些部分、每个部分的哪些字段，正好就是文件里列出的那些。文件里没有的，就接触不到，本来就是这样设计的。

## 怎样分页？

每个列表都分成一页一页：

- 默认**每页 20 行**，**最多 50 行**，由 `limit` 决定。
- 后面还有内容时，这一页的 `meta` 里会带有 `next_cursor`。把它的值作为 `cursor` 发回来，就得到下一页。
- 到了最后一页，`next_cursor` 是 `null`。

游标是书签，不是页码，所以您读到一半时新增的一行，不会让后面的全都错开一位。

## 怎样重试，又不会重复添加？ \{#how-do-i-retry-without-adding-something-twice}

请求要添加内容时，请带上 `Idempotency-Key` 请求头，值是任何一个不重复的字符串，最长 128 个字符。没有收到响应的话，就在 24 小时内，带着同样的值，把同一个请求再发一次：您会得到第一次的那条记录，什么都不会添加两次。同样的值配上不同的请求体，会以 `409` 拒绝。

## 速率限制和错误呢？

每个路由都一样。两样都写在[身份验证](./authentication.md#what-are-the-rate-limits)页面上。
