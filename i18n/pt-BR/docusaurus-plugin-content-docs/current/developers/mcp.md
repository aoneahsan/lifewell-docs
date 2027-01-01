---
title: Conectar um assistente de IA (MCP)
description: "Conecte Claude, ChatGPT, Claude Code ou Cursor ao seu registro no LifeWell pelo servidor MCP: a página de conexão, as exclusões e como desconectar."
keywords: [servidor MCP do LifeWell, conectar o Claude ao LifeWell, conector do ChatGPT, mcp no Claude Code, mcp no Cursor]
topics: [developers, mcp, ai]
sidebar_position: 4
last_update:
  date: 2026-12-26
  author: Equipe LifeWell
---

# Conectar um assistente de IA (MCP)

O servidor MCP do LifeWell permite que um assistente de IA leia e altere seu registro quando você pede: *“quem da minha família faz aniversário este mês?”*, *“adicione o dentista na quinta às nove e meia”*. Você dá um endereço ao assistente, entra no LifeWell e marca na página de conexão o que ele pode fazer. Funciona com Claude, ChatGPT, Claude Code, Cursor e qualquer outro assistente que fale MCP.

O que ele lê é enviado à empresa do assistente: Anthropic para Claude e Claude Code, OpenAI para ChatGPT, Anysphere para Cursor. O que cada empresa guarda segue os termos dela.

## Qual é o endereço?

```text
https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/mcp
```

O mesmo endereço está em **Configurações → Outros aplicativos → Assistentes de IA**, com um botão para copiar. Você nunca cola uma chave em um assistente: ele encontra o acesso ao LifeWell a partir desse endereço e leva você até lá.

## Como conecto cada assistente?

Os menus desses aplicativos mudam de uma versão para outra. Se um passo abaixo não corresponder ao que você vê, procure **Connectors** nas configurações do aplicativo.

### Claude

1. No Claude, abra **Settings → Connectors** e escolha **Add custom connector**.
2. Dê o nome LifeWell e cole o endereço acima.
3. O Claude abre uma página do LifeWell que pergunta o que ele pode ver e alterar. Marque só o que você quer permitir e toque em **Permitir**.

### ChatGPT

1. No ChatGPT, abra **Settings → Apps & Connectors** e escolha **Create**. Em algumas contas, é preciso ativar antes o modo de desenvolvedor.
2. Dê o nome LifeWell, cole o endereço acima e mantenha OAuth como forma de acesso.
3. O ChatGPT leva você à página de conexão do LifeWell. Marque o que ele pode fazer e toque em **Permitir**.

### Claude Code

```bash
claude mcp add --transport http lifewell https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/mcp
```

Depois, inicie o Claude Code, digite `/mcp`, escolha **lifewell** e, em seguida, **Authenticate**. O navegador abre a página de conexão do LifeWell. Marque o que ele pode fazer e toque em **Permitir**.

### Cursor

No Cursor, abra **Settings → MCP** e escolha **Add new MCP server**. Cole isto no arquivo que se abre e salve:

```json
{
  "mcpServers": {
    "lifewell": {
      "url": "https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/mcp"
    }
  }
}
```

O Cursor mostra que lifewell está esperando o acesso. Toque nessa opção, marque o que ele pode fazer na página do LifeWell e toque em **Permitir**.

## O que a página de conexão pergunta? \{#what-does-the-consent-page-ask}

Antes que qualquer assistente chegue ao seu registro, o LifeWell mostra a você, em `https://lifewellapp.com/oauth/consent`:

- **qual aplicativo está pedindo** e o endereço para onde ele levará você de volta. Se não foi de lá que você veio, toque em **Negar**;
- **qual conta LifeWell** ele vai alcançar, o que merece uma olhada se você tem mais de uma;
- **o que ele pode ver**, **o que pode adicionar e alterar** e **o que pode remover**, em frases, cada uma com sua própria caixa de seleção. O que ele pode ver já vem marcado quando a página abre, então desmarque aquilo de que ele não precisa; os outros dois ficam para você marcar;
- um nome escolhido por você para a conexão;
- **Permitir** e **Negar**, lado a lado.

Com o [acesso em duas etapas](./two-step-sign-in.md) ativado, conectar um assistente pede um código. A única exceção é um navegador que você pediu ao LifeWell para lembrar, desde que o assistente só possa consultar. Nada é permitido no seu lugar: toda conexão nova passa por essa página.

O assistente só vê as ferramentas que suas escolhas permitem. Se você marca só o que ele pode ver, ele não tem como alterar nada.

## Como funcionam as exclusões?

Um assistente pode **preparar** uma exclusão; só você pode **realizá-la**. Quando você pede que ele remova algo, ele mostra o que seria excluído e dá a você um link para o LifeWell. Você confirma ali, no LifeWell, em até 10 minutos, ou nada é excluído. Com o acesso em duas etapas ativado, confirmar pede um código novo. Uma frase escondida em uma página da web ou em um documento colado não consegue convencer o assistente a excluir parte do seu registro, porque ele não pode confirmar o próprio pedido.

Isso só vale se você marcou algo que ele pode remover na página de conexão. Sem isso, o assistente não consegue nem preparar uma exclusão.

## Como desconecto um assistente?

Abra **Configurações → Outros aplicativos → Aplicativos conectados** e toque duas vezes em **Desconectar** na linha dele. O acesso termina na próxima solicitação que ele fizer. A lista mostra o que cada aplicativo pode fazer, quando se conectou e quando foi usado pela última vez, e uma conexão nova aparece ali no momento em que você a permite. O LifeWell também envia um e-mail a você quando um aplicativo se conecta. Para mudar o que um assistente pode fazer, desconecte-o e conecte-o novamente.

## Por que não está funcionando?

| O que você vê | O que fazer |
|---|---|
| O assistente pede que você entre novamente | O acesso dele expirou. Entre no LifeWell de novo a partir do assistente |
| Ele diz que não tem uma permissão | Ela não foi dada a ele. Desconecte-o, conecte-o novamente e marque-a na página de conexão |
| O LifeWell sumiu da lista de ferramentas dele, ou toda chamada falha | Ele foi desconectado. Confira **Aplicativos conectados** e conecte-o novamente, se quiser |
| Uma exclusão não fez nada | Ela não foi confirmada no LifeWell em até 10 minutos. Peça de novo |
| Você quer saber o que ele andou fazendo | **Aplicativos conectados** mostra quando cada aplicativo foi usado pela última vez |
