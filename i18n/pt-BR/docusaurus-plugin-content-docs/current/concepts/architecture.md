---
title: "Arquitetura: o que roda onde no LifeWell"
description: "Um aplicativo estático de página única sobre o Postgres, com funções de borda só onde o navegador não pode guardar algo, e por que não há servidor."
keywords: [arquitetura LifeWell, supabase, react, vite, capacitor, funções de borda, spa]
topics: [concepts, architecture]
sidebar_position: 1
sidebar_label: "Arquitetura"
---

# Arquitetura

Um **aplicativo estático de página única**. A compilação gera uma pasta de arquivos, e essa pasta é a publicação inteira. Não há servidor Node em lugar nenhum.

## A forma geral

```text
Navegador / WebView do Android
        │
        ├──────────────► Postgres, pelo PostgREST         (todas as leituras e gravações comuns)
        │                 · segurança em nível de linha
        │                 · permissões por coluna
        │                 · um limite fixo de 50 linhas por lista
        │
        └──────────────► Funções de borda, no Deno        (só o que um navegador não pode guardar)
                          · os dois formulários públicos, atrás de uma verificação contra robôs
                          · a abertura de um link de compartilhamento
                          · a troca de tokens do Google Drive
                          · os recursos de IA e a sua própria chave de IA
                          · as exportações programadas
                          · os pagamentos, por cartão e pelo Google Play
                          · a API, o servidor MCP e os webhooks
                          · os códigos de recuperação do acesso em duas etapas
                          · a exclusão de uma conta
                          · as ações administrativas sobre usuários
```

## A única regra que decide qual dos dois

> Para os dados comuns, o navegador fala direto com o banco de dados. Uma função de borda (edge function) é usada **somente** quando a operação precisa de algo que o navegador nunca pode guardar: um segredo, um privilégio elevado ou a confiança em algo que a pessoa digitou.

Todo o resto é uma consulta direta, feita em seu nome, sob as regras descritas em [Privacidade e segurança](./privacy-and-security.md).

## Por que o limite fica no banco de dados

Porque uma autorização que vive no código do aplicativo precisa ser lembrada em cada ponto de chamada. Com a segurança em nível de linha, é o *banco de dados* que recusa; uma consulta escrita errado não devolve nada, em vez de devolver as linhas de outra pessoa.

É também por isso que não há ORM no aplicativo em execução. O esquema é escrito em TypeScript e transformado em migrações fora dele, mas o próprio aplicativo só fala pela biblioteca cliente, em nome de quem entrou na conta, com as regras valendo.

## De que ele é feito

| Camada | Escolha |
|---|---|
| Framework | React 19 |
| Compilação | Vite 8, sem source maps em produção |
| Rotas | Rotas baseadas em arquivos, com parâmetros de busca tipados |
| Estado do servidor | TanStack Query |
| Estado do cliente | Zustand; nunca o contexto do React para o estado do aplicativo |
| Formulários | React Hook Form e Zod, e as funções de borda também conferem com Zod o que recebem |
| Acessibilidade | O React Aria Components cuida do DOM, das ligações ARIA e do teclado em todos os controles |
| Estilo | Tailwind v4, configurado em CSS, e não em um arquivo de configuração |
| Gráficos | D3 |
| Texto formatado | Tiptap |
| Armazenamento local | Uma única biblioteca, a única coisa que pode tocar no armazenamento do navegador |
| Android | Capacitor 9 |

## Por que não o Firebase

O aplicativo 2.x rodava no Firebase, e um dos defeitos que esta reconstrução veio corrigir é que ele esgotou uma cota gratuita de leituras e ficou fora do ar por um dia.

O modelo de compartilhamento é o outro motivo. Compartilhar parte de um registro com uma pessoa específica é uma questão de linhas, e o Postgres a responde no banco de dados; o antigo armazenamento de documentos a respondia em um arquivo de regras que precisava acompanhar cada consulta.

## Estado na URL

Janelas, abas, filtros, ordenação, paginação e termos de busca ficam na barra de endereço, e não no estado de um componente. Atualizar uma página não faz você perder o lugar, e um link para o que você está vendo é um link para o que você está vendo.
