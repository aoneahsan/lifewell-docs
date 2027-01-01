---
title: "Uso sem conexão e sincronização"
description: "O LifeWell pausa quando a conexão cai e continua sem recarregar quando ela volta, com uma opção para guardar registros rápidos neste dispositivo."
keywords: [LifeWell sem conexão, registrar sem conexão, sincronização, sem internet, continuar registrando sem conexão]
topics: [concepts, offline]
sidebar_position: 4
sidebar_label: "Uso sem conexão e sincronização"
---

# Uso sem conexão e sincronização

O LifeWell confere se uma solicitação de verdade consegue chegar ao aplicativo. Quando a conexão cai, uma mensagem em tela cheia mantém a página atual no lugar. Ela sai quando a conexão volta e uma nova solicitação funciona; a página continua sem recarregar.

## O que funciona sem sinal

**Continuar registrando sem conexão**, em **Configurações → Preferências**, fica ativado até você desativar. Com essa opção ativada, a mensagem de conexão oferece um botão com o mesmo nome, que devolve a página com uma faixa discreta acima dela. Água, humor e passos podem então esperar neste dispositivo, assim como um dia do ciclo e um episódio de uma condição, cada um a partir da própria página. Eles são enviados quando a conexão volta.

As entradas que esperam aparecem como salvas neste dispositivo e ainda não sincronizadas, com **Tentar sincronizar agora** ao lado. Confira isso antes de contar com uma delas. Um dispositivo guarda até 1.000 entradas à espera e recusa a seguinte com uma mensagem, então nada do que já estava esperando é descartado.

Sair da conta envia primeiro o que está esperando, se a sua conexão permitir. O que não puder ser enviado é removido do dispositivo junto com todos os outros dados seus.

Um lembrete do Android já programado no dispositivo ainda pode chegar sem conexão.

## O que não funciona

- **Páginas novas e arquivos que não estão em cache.** O service worker não salva páginas nem intercepta solicitações. Abrir uma página que você ainda não carregou exige conexão.
- **Todo o resto que você lê ou grava.** Notas, entradas do diário, medicamentos, todos os outros acompanhamentos, mensagens, comunidade, compartilhamentos, fotos, compromissos e o acesso à conta precisam do serviço. Só as entradas citadas acima podem esperar.
- **Uma primeira abertura sem conexão.** Na web, o LifeWell não consegue iniciar a partir de uma aba fechada sem conexão. O aplicativo Android abre e mostra a mesma mensagem.

## Como um conflito é resolvido

As entradas à espera são enviadas quando uma conexão de verdade volta, e cada uma leva identificação suficiente para ser enviada duas vezes sem ser registrada duas vezes. O acompanhamento continua aplicando a própria regra:

- Um acompanhamento que **soma** trata a segunda entrada como mais uma medição.
- Um acompanhamento que fica com o valor **mais recente** a trata como uma correção.

Dois copos de água continuam sendo duas entradas. Um segundo humor no mesmo dia toma o lugar do primeiro. Uma entrada pertence ao dia em que você a fez, não ao dia em que foi enviada, e só aparece em outro dispositivo depois do envio.

## A faixa

A mensagem de conexão cobre a página e oferece **Tentar novamente**. **Continuar registrando sem conexão** é o único jeito de passar por ela, e só enquanto essa configuração está ativada e você está na sua conta. A faixa discreta mantém então à vista que você está sem conexão. Quando a conexão volta, o LifeWell envia o que está esperando e atualiza a página sem recarregá-la.

## O que não foi construído, de propósito

Não há uma cópia do aplicativo inteiro para usar sem conexão, e nada é enviado enquanto o LifeWell está fechado. Deixar algumas entradas pequenas esperando é uma forma limitada de não perdê-las em uma queda curta da conexão.
