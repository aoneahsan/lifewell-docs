---
title: 开发者更新记录
description: "LifeWell API、MCP 服务器、Webhook 和日历订阅源的每一处改动，最新的在前，写明日期。API 的版本在它的地址里，目前是 /v1。"
keywords: [lifewell api 更新记录, lifewell api 改动, api 版本]
topics: [developers, changelog]
sidebar_position: 8
last_update:
  date: 2026-12-26
  author: LifeWell 团队
---

# 开发者更新记录

LifeWell API、MCP 服务器、Webhook 和日历订阅源的每一处改动，都列在这里，最新的在前。API 的版本是它地址的一部分，也就是 `/v1`；[OpenAPI 文件](./api.md#where-is-the-full-reference)描述的，永远是它所在的那个版本。

应用本身的改动，写在 [LifeWell 的更新记录](../about/changelog.md)里。

## 2026年12月 \{#december-2026}

- **您的账户**：密钥和已连接的应用，可以得到 `account:read`。`GET /v1/account` 和助手的工具 `list_account`，会返回您的姓名、方案和语言；您账户的其他内容，都不返回。
- **预约**：事项带有 `with_name`，也就是和谁一起，照您输入的原样；只有那个人不在您的人物里时，才会这样写。
- **访问密钥**：密钥停用前一周，LifeWell 会给您发邮件。
- **LifeWell 的地址**：连接页面，和您确认删除的页面，现在都在 `https://lifewellapp.com`。API 的基础地址、MCP 服务器的地址，以及您订阅源的地址，都没有变。

## 2026年11月27日 \{#27-november-2026}

- **日历订阅源**：订阅源带有每条事项的每一次重复，以及从您人物的出生日期得来的生日。

## 2026年11月26日 \{#26-november-2026}

- **放心重试**：凡是添加内容的请求，都认 `Idempotency-Key`：24 小时内，同样的值加上同样的请求体，返回的是第一次的那条记录。

## 2026年11月20日 \{#20-november-2026}

- **Webhook**：一条消息失败八次，不再让它的地址关闭。只有服务器返回 `410 Gone`，或连续五天什么都没有送达，地址才会关闭。
- **错误**：被 LifeWell 自己的规则拒绝的请求，现在得到 `409` 或别的 `4xx`，并说明原因；以前得到的是 `500`。

## 2026年11月19日

- LifeWell 开放了访问密钥（设置 → 其他应用）、带 OpenAPI 文件的 `/v1` API、给 AI 助手用的 MCP 服务器、Webhook、日历订阅源，以及两步验证（设置 → 安全）。
