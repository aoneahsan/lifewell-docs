---
title: "Instalar o LifeWell no Android"
description: O LifeWell no Android é uma versão Capacitor do mesmo aplicativo. Baixe pelo Google Play, entre com o Google e acesse o mesmo registro da versão web.
keywords: [lifewell android, google play, aplicativo capacitor, instalar lifewell android]
topics: [getting-started, android]
sidebar_position: 2
sidebar_label: "Instalar no Android"
---

# Instalar no Android

O aplicativo Android é a mesma aplicação da versão web, empacotada pelo Capacitor. Ele acessa o mesmo registro e usa a mesma conta; o que você escreve no celular aparece no computador, e vice-versa.

## Onde baixar

[LifeWell no Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.lifewell)

| | |
|---|---|
| Identificador do aplicativo | `com.aoneahsan.lifewell` |
| Versão mínima do Android | **Android 9 (API 28)** |
| Série de versões coberta por esta documentação | **3.x** |

Um dispositivo com Android anterior ao 9 não consegue instalar o aplicativo. Esse mínimo é uma configuração de compilação, não uma política, e está escrito aqui porque o Google Play esconde a página do aplicativo em vez de explicar o motivo.

## O que o Android acrescenta \{#what-the-android-build-adds}

- **Lembretes compatíveis no dispositivo.** Com as notificações permitidas, o Android pode entregar lembretes de eventos e de bem-estar mesmo com o aplicativo fechado. Os avisos de doses previstas ficam na caixa de entrada do LifeWell. Veja [Lembretes](../features/reminders.md).
- **Acesso e sessão nativos.** A sessão fica no cofre de chaves do sistema, e não no armazenamento do navegador.
- **Registro de localização**, que fica desativado até você ativá-lo, e um botão **Contatos** ao lado de cada número de telefone.

A lista completa está em [Android](../platforms/android.md#what-the-android-build-adds).

## O que ele não pede

O aplicativo declara, de propósito, um conjunto pequeno de permissões, e cada uma é explicada dentro dele em `/permissions`. Nada pede acesso a SMS nem ao histórico de chamadas. O acesso aos contatos só é pedido quando você toca em Contatos ao lado de um número de telefone. O sistema de lembretes nunca pede a permissão de alarme exato: os lembretes têm horário aproximado de propósito, porque o Google reserva o alarme exato para despertadores e calendários.

A tabela completa está em [Android](../platforms/android.md#permissions).

## Atualizações

O Google Play fornece as atualizações do aplicativo nativo. Instalações compatíveis também podem receber pacotes assinados do Native Update com os arquivos web. O aviso de versão dentro do aplicativo informa quando uma versão mais nova exige atualização. Veja [Atualizações remotas](../platforms/android.md#over-the-air-updates).
