---
id: intro
title: "LifeWell: pessoas e momentos em um só lugar"
description: "O LifeWell reúne as pessoas e os momentos da sua vida em um só lugar: família e amigos, o que você sabe deles, memórias e planos. Na web e no Android."
keywords: [lifewell, aplicativo para a vida, árvore genealógica, pessoas, memórias, família e amigos, aplicativo android]
topics: [overview, getting-started]
slug: /intro
sidebar_position: 1
sidebar_label: "LifeWell"
---

# LifeWell

**Guarde as pessoas e os momentos da sua vida em um só lugar — e tudo o que há ao redor deles.**

O LifeWell reúne as pessoas e os momentos da sua vida em um só lugar. Você começa por você, adiciona quem importa e guarda o que sabe sobre essas pessoas e os momentos que vocês compartilham. Todo o resto que o LifeWell guarda está ali para ajudar sua vida a ir bem.

O LifeWell não é um aplicativo para acompanhar a saúde. Saúde é uma das áreas ao redor das pessoas da sua vida, não o centro do aplicativo.

## As sete áreas, com você no centro

| Área | O que fica nela |
|---|---|
| [Pessoas](./domains/people.md) | Família e trabalho, a árvore genealógica, as pessoas com quem você tem uma conexão, grupos e conversas |
| [Memórias](./domains/memories.md) | Fotos e vídeos, as legendas que dão sentido a eles, memórias, um álbum de recortes |
| [Dia a dia](./domains/everyday.md) | Calendário, compromissos, notas, lugares salvos, lembretes, a lista de compras |
| [Compartilhamento](./domains/sharing.md) | O que você permitiu que outras pessoas lessem: links, partes compartilhadas com alguém próximo, as respostas que voltam |
| [Saúde](./domains/health.md) | Sinais vitais, medicamentos, alimentação, movimento, sono, condições de saúde, resultados de exames |
| [Mente](./domains/mind.md) | Um diário, sessões guiadas, humor, gratidão, respiração |
| [Fases da vida](./domains/stages.md) | Ciclo, fertilidade, menopausa, os primeiros anos de uma criança |

**Você** não é uma das sete. É a conta: seu perfil, seu plano, suas configurações e os controles de tudo o que está acima.

Seis das sete podem ser [desativadas](./domains/overview.md#switching-an-area-off). Desativada quer dizer fora do caminho: o menu deixa de listar a área, tudo o que você registrou é mantido, e qualquer página continua abrindo pelo link direto. Compartilhamento não tem esse botão, porque o que você permitiu que outras pessoas lessem precisa continuar visível para você.

## Onde ele funciona

| | |
|---|---|
| Web | Em qualquer navegador atual, em [lifewellapp.com](https://lifewellapp.com) |
| Android | Uma versão Capacitor do mesmo aplicativo. Veja [Android](./platforms/android.md) |
| iOS | [Removido em 16 de julho de 2026](./platforms/ios.md). Não há conta de desenvolvedor da Apple por trás dele |
| Extensão de navegador | [Não publicada](./platforms/browser-extension.md). Não há nada para instalar |

## O que vale para o seu registro

- **Algumas entradas rápidas podem esperar no dispositivo.** Com **Continuar registrando sem conexão** ativado, água, humor, passos, um dia do ciclo e um episódio de uma condição são enviados quando a conexão volta. As outras páginas ficam em pausa sem conexão.
- **Fotos e arquivos vão para o seu próprio Google Drive**, com uma permissão que alcança só os arquivos criados pelo LifeWell. Veja [Onde seu registro fica](./your-data/where-it-lives.md).
- **Você pode exportar um intervalo de datas escolhido** pelo próprio aplicativo: os dados do registro em JSON ou CSV, ou um resumo em PDF. Cada tabela tem o limite de 5.000 linhas por exportação. O formato está descrito [campo por campo](./reference/export-format.md).
- **Você pode excluir a conta ativa, ou uma área dela**, e o aplicativo diz quantas entradas a área tinha. Backups manuais criptografados podem guardar uma cópia anterior até serem substituídos, como explica a página de privacidade.

## Versão

Esta documentação trata do aplicativo **LifeWell 3.x**, refeito a partir da versão 2.x já lançada, sobre uma nova infraestrutura.

:::warning[A atualização da 2.x para a 3.0.0 zerou os registros]
A infraestrutura foi trocada sem um caminho de migração. Atualizar diretamente da 2.x para a 3.0.0 não levou o registro antigo. A decisão foi tomada quando o aplicativo ainda não tinha usuários reais, e continua documentada aqui porque, para quem abre o aplicativo, uma limpeza proposital e uma falha grave podem parecer a mesma coisa.
:::

## Para onde ir agora

- Para instalar: [web](./getting-started/install-web.md) · [Android](./getting-started/install-android.md)
- Depois: [o primeiro acesso](./getting-started/first-run.md), [um passeio rápido](./getting-started/tour.md) e [o passeio pela página e a apresentação](./getting-started/tours-and-walkthrough.md)
- Se você veio por causa dos seus dados: [exportar](./your-data/export.md) · [excluir](./your-data/delete.md) · [o formato do arquivo exportado](./reference/export-format.md)
- Para conectar o LifeWell a um aplicativo de calendário, a um script ou a um assistente de IA: [Desenvolvedores](./developers/index.md)
