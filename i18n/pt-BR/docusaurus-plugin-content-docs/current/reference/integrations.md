---
title: Serviços de terceiros
description: "Cada serviço externo com que o LifeWell conversa, do Supabase ao acesso com o Google: para que serve, o que recebe e o que ocorre sem a chave dele."
keywords: [integrações do LifeWell, serviços de terceiros, supabase, google drive, polar, anthropic, sentry, amplitude, clarity, onesignal]
topics: [reference, privacy]
sidebar_position: 3
---

# Serviços de terceiros

Tudo com que o LifeWell conversa e que não é o LifeWell. Fora o banco de dados, sem o qual ele não funciona, **cada um deles fica desativado quando a chave dele está ausente**: um serviço sem configuração é simplesmente ignorado, em vez de falhar durante o uso.

O que você conecta por conta própria (um assistente de IA, um endereço de webhook, um calendário que lê seu feed) recebe o que você permitiu e está descrito em [Desenvolvedores](../developers/index.md).

## Seu registro

| Serviço | Para que serve | O que recebe |
|---|---|---|
| **Supabase** | O banco de dados e o acesso à conta | Tudo o que você registra. É ali que o registro fica |
| **Conta do Google** | O acesso à conta | Seu endereço de e-mail e seu nome, do Google para nós |
| **Google Drive** | Suas fotos e seus arquivos | Os próprios arquivos, no **seu** Drive, com uma permissão que alcança só o que o LifeWell criou |
| **Cloudflare** | Hospedar o aplicativo web | As solicitações feitas ao site, com seu endereço IP e detalhes do navegador |
| **Open Food Facts** | Encontrar um alimento embalado pelo número do código de barras, quando você digita um | Esse número e o que qualquer site vê quando alguém abre uma página. Nada é enviado no caso de um alimento que o LifeWell já tem na própria lista |

O acesso é só pelo Google, então **nunca vemos nem guardamos uma senha**.

## O que vai para uma IA \{#what-goes-to-an-ai}

| Serviço | Para que serve | O que recebe |
|---|---|---|
| **Anthropic** | Escrever as respostas da IA: uma estimativa de alimento, uma nota sobre suas medições e os registros propostos a partir de uma gravação do Fale e registre | Só o que aquela solicitação leva |
| **OpenAI** | Responder quando a Anthropic não está disponível, e sempre que você usa sua própria chave da OpenAI | O mesmo, nas solicitações que ela responde |
| **Groq** | Fazer, no servidor, a versão escrita de uma gravação do Fale e registre | A própria gravação, pelo tempo necessário para transcrevê-la |
| **O serviço de voz do seu navegador** | A versão escrita ao vivo enquanto você fala | Sua voz enquanto você fala. O navegador escolhe o serviço e pode enviar o áudio aos servidores do provedor dele |

[Privacidade e segurança](../concepts/privacy-and-security.md#what-goes-to-an-ai) diz o que cada solicitação leva e o que nunca vai.

## Pagar por um plano \{#paying-for-a-plan}

| Serviço | Para que serve | O que recebe |
|---|---|---|
| **Polar** | Receber os pagamentos com cartão na web, como revendedora e responsável pela venda (merchant of record) | Seu endereço de e-mail, seu nome, seu país de cobrança, o cartão com que você paga, o plano que você comprou e o identificador da sua conta LifeWell. O LifeWell nunca vê o cartão |
| **Google Play Billing** | Assinaturas dentro do aplicativo Android | Nada hoje: está pronto, mas desativado no momento. Veja [Planos](../plans.md#on-android) |

Nada do seu registro vai para nenhum dos dois.

## Avisos para você

| Serviço | Para que serve | O que recebe |
|---|---|---|
| **OneSignal** | Notificações push opcionais | Depois que você ativa o push em um dispositivo, a inscrição de push dele e o identificador da sua conta LifeWell. Nenhuma das suas entradas |

O push é **só de recebimento**, de propósito: o aplicativo inscreve um dispositivo e leva o toque à página certa. A equipe do LifeWell pode enviar um comunicado; o aplicativo não envia push automaticamente por eventos da conta. Os lembretes não passam pelo OneSignal: um lembrete do Android é agendado no dispositivo, e o aviso de um medicamento aparece na caixa de entrada do LifeWell. Veja [Lembretes](../features/reminders.md#push-notifications).

## Como sabemos que o produto funciona

| Serviço | Para que serve | O que recebe |
|---|---|---|
| **Google Analytics 4** | Quais páginas são usadas | A página, o nome de um evento e propriedades permitidas, o tipo de dispositivo e, de forma aproximada, de que parte do mundo veio a visita |
| **Amplitude** | Quais ações são feitas | A página, o nome de um evento e propriedades permitidas |
| **Microsoft Clarity** | Reproduzir sessões, para encontrar onde a interface falha | Algumas páginas públicas enquanto você está fora da conta. Não é carregado no registro da sua conta |
| **Sentry** | Erros | A falha, a tela e a versão. Sem nome, sem endereço de e-mail e sem endereço IP |

**Nenhum deles leva o conteúdo do seu registro.** Uma propriedade de estatística só passa se o catálogo do evento a declarar e se o valor passar por uma verificação de tipo, então uma frase, um endereço de e-mail ou uma medição não passam. Os filtros são testados com identificadores de verdade, e o teste falha se algum deles passar.

O Clarity não recebe nenhum identificador de conta LifeWell. Os outros três recebem quando você está na sua conta, então não são anônimos.

## Manter os formulários utilizáveis

| Serviço | Para que serve |
|---|---|
| **Cloudflare Turnstile** | Uma verificação contra robôs nos formulários de contato e de participação e na resposta a um registro compartilhado |

O Turnstile recebe sinais do navegador e do dispositivo. Ele não recebe o que você digita nesses formulários.

## Arquivos e e-mails enviados

As gravações do Fale e registre, as cópias programadas, as fotos de documentos de identidade e o comprovante de uma transferência ficam em um serviço de armazenamento nosso. Suas fotos e seus arquivos, não: eles estão no seu Google Drive. [Onde seu registro fica](../your-data/where-it-lives.md) lista todos os lugares.

Os e-mails do LifeWell saem por esse mesmo serviço, e não por uma plataforma de e-mail de terceiros. Você recebe um quando sua conta é criada ou excluída, quando uma cópia programada fica pronta, quando alguém dá a você uma vaga do plano Family ou pergunta sobre seu tipo sanguíneo, e quando muda algo que pode chegar à sua conta: uma chave de acesso, um endereço de webhook, um feed de calendário, um aplicativo conectado ou o acesso em duas etapas. Um convite vai para o endereço que alguém do LifeWell nos pediu para convidar. Se você chega por um dos nossos e-mails, registramos qual foi; a [Política de Privacidade](https://lifewellapp.com/privacy) diz para quê.

## Atualizações remotas \{#over-the-air-updates}

O aplicativo Android recebe pacotes assinados do Native Update, um serviço nosso. Esse serviço fica sabendo qual versão está instalada, o idioma do celular e seu endereço IP, ligados a um número aleatório criado só para aquela instalação. Se o aplicativo fica desatualizado por tempo demais, ele também fica sabendo o modelo do celular, a versão do Android, o tipo de conexão e as atualizações que o aplicativo tentou instalar. Nenhum nome, nenhuma conta e nada do seu registro vai para ele. As versões nativas chegam pelo Google Play. Veja [Android](../platforms/android.md#over-the-air-updates).

## O que não existe, de propósito

- **Nenhuma rede de publicidade** nem código de anúncios de terceiros.
- **Nenhum corretor de dados, e nada é vendido.**
- **Nenhum backend do Firebase.** O aplicativo 2.x funcionava sobre o banco de documentos do Google; a versão 3.0.0 não, e um dos defeitos que esta reconstrução corrige é o esgotamento da cota de leitura que tirou o aplicativo 2.x do ar por um dia.
- **Nenhum provedor de mapas.** O LifeWell não mostra nenhum mapa de ruas, então nenhum serviço de mapas fica sabendo onde você está.
- **Nenhuma conexão com um calendário externo.** Nada é lido do Google Agenda nem de qualquer outro, e nada é escrito neles. Um calendário pode ler o seu por um [endereço privado](../developers/calendar-feeds.md) que você cria.
