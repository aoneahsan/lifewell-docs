---
title: "LifeWell na web: navegadores e limites"
description: "Use o LifeWell no Chrome, Edge, Firefox ou Safari atuais, com a mesma conta do Android, e veja como funcionam lembretes, compartilhamento e conexão."
keywords: [aplicativo web LifeWell, navegadores compatíveis, aplicativo web progressivo, pwa]
topics: [platforms, web]
sidebar_position: 1
sidebar_label: "Web"
---

# Web

[lifewellapp.com](https://lifewellapp.com) abre o LifeWell em um navegador. O aplicativo Android usa a mesma conta e o mesmo registro, enquanto as notificações e o compartilhamento funcionam como cada plataforma permite.

## Navegadores

As versões atuais do Chrome, do Edge, do Firefox e do Safari. O aplicativo precisa de JavaScript; as páginas públicas podem ser lidas sem ele.

## O que a versão web não tem \{#what-the-web-build-does-not-have}

Algumas ações dependem do navegador e do sistema operacional:

- **Lembretes locais que chegam com o aplicativo fechado.** Os alertas compatíveis de eventos e de bem-estar são agendados pelo Android quando as notificações são permitidas. Uma aba fechada do navegador não pode entregar esses alertas no dispositivo. Os avisos de doses de medicamentos são iguais nos dois: aparecem na caixa de entrada do LifeWell.
- **A janela de compartilhamento do sistema.** Compartilhar uma [lista de compras](../features/shopping-list.md) na web abre a janela do próprio aplicativo, com um botão para copiar, em vez da janela do sistema.
- **O registro de por onde você anda.** Quem registra o [histórico de localização](../features/maps.md#location-history) é o aplicativo Android.
- **A escolha de um número nos contatos do celular.** O [botão Contatos](../domains/people.md#choosing-a-number-from-your-contacts) está no aplicativo Android.

A mesma conta e os mesmos registros salvos estão disponíveis nas duas plataformas. Confira na página de cada recurso como os avisos são entregues e quais permissões ele usa.

## Adicionar à tela inicial \{#adding-it-to-a-home-screen}

A maioria dos navegadores oferece a instalação, que dá a você um ícone e uma janela sem barra de endereço. **Configurações → Preferências** tem **Instalar o LifeWell** onde o navegador permite, e os três passos para o Safari em um iPhone ou iPad. É o mesmo aplicativo web, e ele se mantém atualizado sozinho.

## Sem conexão

O aplicativo web bloqueia a página atual enquanto a conexão está fora. Com **Continuar registrando sem conexão** ativado, você pode escolher deixar na fila deste dispositivo os registros rápidos compatíveis; o resto do registro ainda precisa do servidor. O aplicativo não guarda páginas em cache para abrir sem conexão. Veja [Uso sem conexão e sincronização](../concepts/offline-and-sync.md).

## As páginas públicas

Alguns endereços funcionam sem conta nenhuma: as [ferramentas](../features/tools.md), a página de nomes de bebês, o diretório de doadores de sangue, o blog, as páginas de recursos, as comparações, o histórico de versões e as quatro páginas legais. São páginas comuns, entregues como HTML de verdade, e não montadas por JavaScript depois de carregar, então um mecanismo de busca ou um robô de IA lê as mesmas palavras que você.
