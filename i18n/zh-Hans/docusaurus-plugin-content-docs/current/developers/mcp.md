---
title: 连接 AI 助手（MCP）
description: "把 Claude、ChatGPT、Claude Code 或 Cursor 通过 MCP 连接到 LifeWell：连接页面、怎样确认删除、怎样断开。"
keywords: [lifewell mcp 服务器, 把 claude 连接到 lifewell, chatgpt 连接器, claude code mcp, cursor mcp]
topics: [developers, mcp, ai]
sidebar_position: 4
last_update:
  date: 2026-12-26
  author: LifeWell 团队
---

# 连接 AI 助手（MCP）

有了 LifeWell 的 MCP 服务器，AI 助手就能在您要求时读取和更改您的记录，比如“家里谁这个月过生日？”或“把星期四九点半的牙医预约加进去”。您把一个地址交给助手，登录 LifeWell，再在连接页面上勾选它可以做什么。Claude、ChatGPT、Claude Code、Cursor 都可以，别的支持 MCP 的助手也可以。

助手读到的内容，会交给做它的那家公司：Claude 和 Claude Code 是 Anthropic，ChatGPT 是 OpenAI，Cursor 是 Anysphere。它们会留下什么，由它们自己的条款规定。

## 地址是什么？

```text
https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/mcp
```

同一个地址也在**设置 → 其他应用 → AI 助手**里，旁边有复制按钮。您从来不用把密钥粘贴给助手：它从这个地址找到 LifeWell 的登录，再带您过去。

## 怎样连接各个助手？

这些应用的菜单，会随着版本换地方。下面的步骤和您看到的对不上时，请在那个应用的设置里找**连接器**。

### Claude

1. 在 Claude 中打开**设置 → 连接器**，然后选择**添加自定义连接器**。
2. 名称写 LifeWell，粘贴上面的地址。
3. Claude 会打开一个 LifeWell 页面，问您它可以查看和更改什么。只勾选您愿意给它的内容，再点击**允许**。

### ChatGPT

1. 在 ChatGPT 中打开**设置 → 应用与连接器**，然后选择**创建**。有些账户需要先开启开发者模式。
2. 名称写 LifeWell，粘贴上面的地址，登录方式保持 OAuth 不变。
3. ChatGPT 会带您进入 LifeWell 的连接页面。勾选您允许它用的内容，再点击**允许**。

### Claude Code

```bash
claude mcp add --transport http lifewell https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/mcp
```

然后启动 Claude Code，输入 `/mcp`，选择 **lifewell**，再选择 **Authenticate**。浏览器会打开 LifeWell 的连接页面。勾选您允许它用的内容，再点击**允许**。

### Cursor

在 Cursor 中打开**设置 → MCP**，选择**添加新的 MCP 服务器**。把下面的内容粘贴到打开的文件里，然后保存：

```json
{
  "mcpServers": {
    "lifewell": {
      "url": "https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/mcp"
    }
  }
}
```

Cursor 会显示 lifewell 需要登录。点击它，在 LifeWell 的页面上勾选您允许它用的内容，再点击**允许**。

## 连接页面会问什么？ \{#what-does-the-consent-page-ask}

在任何助手接触您的记录之前，LifeWell 会在 `https://lifewellapp.com/oauth/consent` 给您看：

- **提出请求的是哪个应用**，和它会带您回到的地址。如果那不是您刚才开始的地方，请点击**拒绝**；
- **它要接触的是哪个 LifeWell 账户**；您有不止一个账户的话，值得看一眼；
- **它可以查看什么**、**它可以添加和更改什么**、**它可以删除什么**，都写成完整的句子，每一句都有自己的勾选框。页面打开时，可以查看的已经勾选，所以请把它不需要的取消勾选；另外两样，由您来勾选；
- 您自己给这个连接起的名字；
- 并排的**允许**和**拒绝**。

开启了[两步验证](./two-step-sign-in.md)时，连接助手会要一个验证码。只有一种例外：您让 LifeWell 记住的浏览器，而助手又只能查看。没有什么会替您允许：每一个新连接，都要经过这个页面。

助手只看得到您的选择允许它用的工具。只勾选它可以查看的，它就没有任何办法更改什么。

## 删除是怎样处理的？

助手可以**准备**一项删除，只有您能**执行**它。您请它删除什么时，它会给您看要删掉的是什么，再给您一个通往 LifeWell 的链接。您要在 10 分钟内，到 LifeWell 里确认，不然什么都不会删除。开启了两步验证的话，确认时要输入新的验证码。藏在网页或粘贴文档里的一句话，没有办法哄着助手删掉您记录里的内容，因为助手不能确认它自己的请求。

只有您在连接页面上勾选了它可以删除的内容，才会有这一步。没有勾选的话，助手连准备删除都做不到。

## 怎样断开助手？

打开**设置 → 其他应用 → 已连接的应用**，在它那一行点击**断开连接**两次。从它发出的下一个请求起，它就进不来了。清单显示每个应用可以做什么、什么时候连接的、上次是什么时候使用的；新连接在您允许的那一刻，就会出现在那里。有应用连接时，LifeWell 还会给您发邮件。想更改助手可以做的事，请断开它，再重新连接。

## 为什么用不了？

| 您看到的 | 怎么办 |
|---|---|
| 助手请您重新登录 | 它的登录到期了。请从助手里重新登录 LifeWell |
| 它说缺少某项权限 | 这一项没有给它。请断开它，重新连接，并在连接页面上勾选这一项 |
| LifeWell 不在它的工具列表里了，或每次调用都失败 | 它被断开了。请查看**已连接的应用**，还想用它的话，就重新连接 |
| 删除之后，什么都没有少 | 10 分钟内没有在 LifeWell 里确认。请再请它做一次 |
| 您想知道它做过什么 | **已连接的应用**显示每个应用上次是什么时候使用的 |
