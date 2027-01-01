---
title: "Histórico de versões: LifeWell 3.0 em diante"
description: "O LifeWell 3.0 (versão 3.22.0) é uma reconstrução completa sobre outro backend. O que veio com ele, o que cada versão acrescentou e o que saiu."
keywords: [lifewell 3.0, lifewell 3.22.0, lifewell 3.32.0, histórico de versões, notas de versão, novidades]
topics: [about, changelog]
sidebar_position: 2
sidebar_label: "Histórico de versões"
---

# Histórico de versões

Uma reconstrução completa do aplicativo 2.x. O mesmo produto, reescrito, sobre outro backend.

:::warning[A versão 3.22.0 zera seu registro]
**IMPORTANTE: o LifeWell 3.0 começa do zero. Os dados que você registrou em versões anteriores não são transferidos: esta versão usa um novo sistema de contas, e suas entradas anteriores não são migradas.**

O backend foi substituído **sem caminho de migração**. O registro guardado pela 2.x não é transferido. A decisão foi tomada de propósito, enquanto o aplicativo não tinha usuários reais, e é dita com clareza porque, vistos de dentro, um recomeço proposital e uma falha catastrófica são idênticos.

Se você ainda usa a versão 2 no Android, a página de exportação dela pode gerar um PDF ou CSV dos seus dados de saúde antes de você atualizar.
:::

O que há de novo nela:

- Reconstruído do zero: mais rápido, mais leve e organizado em torno das pessoas e dos momentos da sua vida (família, memórias e dia a dia), com saúde, mente e fases da vida ao redor.
- Suas fotos e seus arquivos vão para seu próprio Google Drive. O LifeWell guarda uma referência ao arquivo, não o arquivo em si.
- Acesso com o Google em todos os dispositivos.

O restante desta página é a versão longa desses pontos.

## Janeiro de 2027 \{#january-2027}

Duas pessoas podem fazer mais juntas, e a busca encontra mais. A web já tem tudo isso. O Android recebe com a 3.32.0.

- **O que alguém compartilha com você abre do seu lado.** Cada parte tem uma página própria, com a mesma forma que tem do lado dessa pessoa. Você pode deixar um comentário ou adicionar uma entrada onde ela permitir. Veja [Um nível para uma pessoa conectada](../domains/sharing.md#a-level-for-a-connected-person).
- **Um convite chega à pessoa certa.** Quem não tem conta recebe um único e-mail com a sua mensagem, e seu pedido espera até essa pessoa entrar. Um convite sem resposta expira depois de 30 dias. Veja [Quando alguém convida você](../domains/people.md#when-somebody-invites-you).
- **Profissionais escrevem a própria listagem**: quem são, em que horários atendem e, se pedirem, uma verificação do número de registro. Veja [Sua própria listagem](../features/professionals.md#a-listing-of-your-own).
- **Uma mensagem mostra quando foi lida.** Qualquer uma das duas pessoas pode desativar isso, e então nenhuma delas fica sabendo. Veja [Conversas](../features/community-and-chats.md#chats).
- **Você pode excluir o que escreveu em um grupo**, inclusive as publicações sem seu nome. Veja [Comunidade](../features/community-and-chats.md#community).
- **Suas notificações dizem mais**: uma resposta à sua pergunta, um acesso em um dispositivo novo, uma gravação que ficou pronta. Veja [Suas notificações](../features/reminders.md#your-notifications).
- **A busca encontra uma palavra em suas outras formas**, também em russo, árabe e hindi, e um acento que você deixa de fora não faz diferença. Veja [Busca](../features/search.md).
- **Um navegador que você pede ao LifeWell para lembrar é lembrado por 30 dias.** O aplicativo Android não tem essa opção: é um código a cada acesso, e você continua na sua conta. Veja [Acesso em duas etapas](../developers/two-step-sign-in.md).
- **A barra na parte inferior do celular se recolhe** e continua como você a deixou.
- **O coração agora é um passarinho, o pisco-de-peito-ruivo**, no aplicativo, neste site e no seu celular.

## Dezembro de 2026: 3.32.0 \{#december-2026-3320}

Dez idiomas e portas que só você abre. A web já tem tudo isso. O Android recebe com a versão que leva este número.

- **O LifeWell pode ser lido em dez idiomas.** Árabe e urdu são lidos da direita para a esquerda, e os e-mails também chegam no seu idioma. Veja [Idioma e unidades](../concepts/language-and-units.md).
- **Fale e registre.** Você conta o que aconteceu, o LifeWell escreve o que entendeu, e nada entra no seu registro até você ler.
- **Acesso em duas etapas, se você quiser**: um código do seu celular depois do Google e dez códigos de recuperação para o dia em que o celular sumir. Veja [Acesso em duas etapas](../developers/two-step-sign-in.md).
- **As Configurações têm um lugar para outros aplicativos**: uma chave para um script, uma conexão para um assistente de IA, mensagens para seu próprio servidor, um endereço de calendário. Cada um faz só o que você permitiu, e você pode encerrá-lo. Veja [Desenvolvedores](../developers/index.md).
- **Pro e Family podem ser pagos com cartão**, por mês ou por ano. Veja [Planos](../plans.md).
- **Um passeio curto nas páginas que precisam de um** e uma página que mostra como o LifeWell funciona do começo ao fim. Veja [O passeio pela página e a apresentação](../getting-started/tours-and-walkthrough.md).

No Android, essa versão também traz:

- **Registros sem conexão.** A água, o humor e os passos que você registra sem conexão ficam no seu celular e são enviados quando a conexão volta. Veja [Uso sem conexão e sincronização](../concepts/offline-and-sync.md).
- **Um histórico de localização, se você escolher registrar um.** Ele é aproximado e funciona em segundo plano: uma notificação fica visível, os pontos são arredondados para cerca de 100 metros e guardados por até 90 dias, e só chegam à sua conta se você mantiver uma cópia nela. Veja [Histórico de localização](../features/maps.md#location-history).

## 29 de outubro de 2026

- **A página inicial aparece mais cedo no celular.** Os estilos dela agora vão dentro da própria página, então a primeira tela não espera mais por um arquivo separado, e a pausa mais longa durante a abertura ficou menor.
- **O link do perfil diz de quem ele é.** Os leitores de tela agora leem *“Seu perfil”* com suas iniciais, e todo link que abre uma nova aba avisa isso.
- **Uma política de segurança do navegador vale para todas as páginas.** Ela lista os serviços dos quais o LifeWell pode carregar scripts, conexões e quadros, e o navegador recusa todo o resto.
- **Páginas privadas nunca são oferecidas aos buscadores como a página inicial.** Um endereço de dentro do aplicativo agora pede aos mecanismos de busca que não o listem.
- **Uma etapa que não existe sai do endereço.** Abrir *Como o LifeWell funciona* em uma etapa que não é uma das seis leva à primeira e remove o número que sobrou.

## 27 e 28 de outubro de 2026

- **As fotos do documento de identidade são guardadas e removidas.** Adicionar a frente e o verso do documento de uma pessoa agora guarda as duas fotos, e remover o documento as exclui. Veja [Fotos do documento de identidade](../domains/people.md#identity-card-pictures).
- **Uma vaga do plano Family envia um aviso.** Dar uma vaga a uma conexão da família, ou retomá-la, agora chega à caixa de entrada dessa pessoa.
- **Um nome longo recebe um aviso.** Um nome tem no máximo 60 caracteres, e um nome maior agora mostra *“Mais de 60 caracteres. Um primeiro nome ou ‘mamãe’ basta.”*
- **A página de permissões cita mais três grupos** que o Android concede quando o aplicativo é instalado: o contador no ícone do aplicativo, o recebimento de notificações e as compras pelo Google Play. Veja [`/permissions`](https://lifewellapp.com/permissions).
- **Um novo ícone do aplicativo.** O ícone, a aba do navegador e a tela de abertura do Android agora levam a marca do cabeçalho do aplicativo. O aplicativo Android passa a mostrá-la na próxima atualização dele no Google Play.

## Outubro de 2026: 3.23 a 3.25

A versão 3.25.0 chegou ao Google Play e à web em outubro. O aplicativo web se atualiza sozinho; o aplicativo Android recebe as mesmas mudanças como uma atualização remota.

- **Pessoas primeiro.** A página inicial agora diz *“As pessoas e os momentos da sua vida, em um só lugar.”* Os menus agora começam por você, família e trabalho, e memórias; no celular, a barra inferior mostra Hoje, Pessoas, Speak, Memórias e Mais. Veja [Pessoas](../domains/people.md).
- **Um passeio nas páginas que importam.** Um botão de passeio fica no cabeçalho, e cada uma dessas páginas mostra uma dica uma única vez. Você pode pular o passeio, fechá-lo ou ir direto a qualquer etapa, tanto no celular quanto no computador. [`/how-lifewell-works`](https://lifewellapp.com/how-lifewell-works) percorre o aplicativo inteiro com telas reais. Veja [O passeio pela página e a apresentação](../getting-started/tours-and-walkthrough.md).
- **Tarefas em andamento.** As exportações e as gravações que o Fale e registre está lendo aparecem em `/jobs`, com uma notificação quando uma exportação fica pronta. Veja [Tarefas em andamento](../your-data/export.md#jobs).
- **Abertura mais rápida.** As páginas públicas agora chegam já desenhadas, antes de qualquer script ser executado.
- **Compartilhar um compromisso em uma conversa.** *Compartilhar algo do meu registro* envia um link para um compromisso futuro, nunca uma cópia do seu registro. Veja [Compartilhar um compromisso em uma conversa](../features/community-and-chats.md#sharing-an-appointment-in-a-chat).
- **A página de permissões cita o microfone.** Na web, o navegador pede o microfone só enquanto você grava no Fale e registre. Veja [`/permissions`](https://lifewellapp.com/permissions).
- **No Pro e no Family, a IA continua funcionando quando o crédito gratuito faz uma pausa.** O crédito gratuito de IA é gasto em cotas por hora. Quando ele não está disponível, um modelo pago de baixo custo responde dentro da cota normal do plano, então nada a mais é concedido nem cobrado. No Free, a IA espera, e uma gravação enviada nesse intervalo fica guardada e é transformada em registros depois. A [Política de Privacidade](https://lifewellapp.com/privacy) cita todos os serviços de IA envolvidos.

## 25 de setembro de 2026

- **Os preços são em dólares americanos.** O Pro custa US$ 9,99 por mês ou US$ 99,90 por ano. O Family custa US$ 8,99 por vaga ao mês ou US$ 89,90 por vaga ao ano, a partir de três vagas e sem limite máximo; você escolhe a quantidade e distribui as vagas depois, só para quem já tem com você uma conexão da família. Uma vaga não compartilha nada, qualquer um dos lados pode encerrá-la, e, se o plano termina, todas as vagas terminam. A compra no Android usa o sistema de faturamento do Google Play, mas está desativada até ser comprovada no dispositivo e na loja; o aplicativo não leva a nenhuma outra página de pagamento. Veja [Planos](../plans.md#family-seats).
- **Escolha um número nos seus contatos.** Um botão *Contatos* ao lado de cada campo de telefone permite escolher um número. O Android pede a leitura e a alteração de contatos como uma única permissão; o LifeWell só lê o contato que você escolhe e nunca altera sua lista de contatos. Veja [Pessoas](../domains/people.md#choosing-a-number-from-your-contacts).
- **Fotos do documento de identidade para uma pessoa do seu registro**: frente e verso, guardadas com o LifeWell, com criptografia, abertas só por administradores para uma verificação e nunca mostradas a você, à pessoa ou em qualquer link. Veja [Pessoas](../domains/people.md#identity-card-pictures).
- **Um menu mais curto.** Marque qualquer página com a estrela para mantê-la em *Favoritos*, no topo do menu, até o limite de 12. *Todas as páginas*, no fim do menu, lista tudo; uma página que tem outras ao lado termina com uma linha *Mais em …*; e *Sair da conta* ficou mais fácil de achar: embaixo do seu nome no celular, no fim da barra lateral no computador, no seu perfil e em primeiro lugar em Configurações → Segurança.
- **Pedir uma conexão a alguém é um único pedido.** Quando ele não pode ser enviado, porque a entrada da pessoa não tem endereço de e-mail, porque o endereço é o seu ou porque você já pediu vezes demais, o aplicativo diz qual é o motivo.

## Os dois números de versão

A página da loja chama este lançamento de **LifeWell 3.0**. A compilação leva a versão **3.22.0**. São o mesmo lançamento.

O número do meio no nome de uma versão do LifeWell é o código de versão do Android, e aqui ele é 22; por isso o nome precisa ser 3.22.0, e a compilação não é gerada se não for. As notas de cada versão aparecem na [página do Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.lifewell).

## O backend mudou

Do banco de documentos que o aplicativo 2.x usava para o Postgres.

O motivo não é moda. O aplicativo 2.x esgotou uma cota diária gratuita de leituras e ficou fora do ar por um dia, até a cota ser renovada. E compartilhar parte de um registro com uma pessoa específica é uma questão em nível de linha, que o Postgres responde no próprio banco de dados, e não em um arquivo de regras que precisa acompanhar cada consulta.

As consequências que você percebe: não há cota de leitura para esgotar, toda lista tem um limite no banco de dados e as regras de compartilhamento valem onde os dados estão.

## Uma única fonte por trás de cada acompanhamento

`/tracking`, `/health/water` e a ação rápida do painel eram três lugares que gravavam o mesmo número e acabavam divergindo. Agora são três páginas sobre a mesma fonte. Um copo registrado em uma delas aparece nas outras.

## Novidades deste lançamento

- **[Calendário e compromissos](../features/calendar-and-appointments.md)**, com uma lista de verificação em cada compromisso.
- **[Lembretes](../features/reminders.md)**, com três botões gerais e um horário de silêncio para cada dispositivo. O próprio Android entrega os de um item do calendário ou de uma pausa no trabalho; o aviso de um medicamento aparece na caixa de entrada do LifeWell.
- **[Comunidade e conversas](../features/community-and-chats.md)**: grupos, publicações, respostas, mensagens, bloqueio e uma moderação que nunca conta a quem publicou quem fez a denúncia.
- **[Profissionais](../features/professionals.md)**, com uma verificação que afirma exatamente uma coisa.
- **[Doação de sangue](../features/blood-donation.md)**, com uma liberação do contato que é dada uma vez e pode ser retirada.
- **[A lista de compras](../features/shopping-list.md)**, que pode ser compartilhada como texto simples.
- **[Seis botões de área](../domains/overview.md#switching-an-area-off)**: desative uma área sem excluir nada.
- **[Compartilhamento](../domains/sharing.md)**, a sétima área e a única sem botão: um link pode mostrar um acompanhamento, seus medicamentos ou uma árvore, com uma aba para cada coisa compartilhada.
- **[Telas conforme quem você é](../getting-started/first-run.md#the-one-answer-that-changes-what-you-see)**: uma resposta decide se seis telas das fases da vida aparecem no menu.
- **[Exportação em três formatos](../your-data/export.md)**, criada no seu dispositivo, e exportações programadas em um plano pago.
- **[Um único painel de aparência](../concepts/appearance.md)** com oito ajustes, aplicados antes de a página aparecer.
- **[Um painel administrativo](../admin.md)** com um registro de auditoria em que ninguém pode escrever diretamente.
- **[Um programa de indicações](../features/referrals.md)**, que conta um cadastro confirmado, nunca um clique.

## Removido

- **iOS.** Removido em 16/07/2026, porque não há conta Apple Developer. Veja [iOS](../platforms/ios.md).
- **A extensão de navegador.** Ela nunca foi publicada, então não há nada para instalar. Veja [Extensão de navegador](../platforms/browser-extension.md).
- **Calculadoras que repetiam as do ZTools.** Os quatorze endereços delas redirecionam para lá. Veja [Ferramentas](../features/tools.md).

## O que não existe ou não está ativado \{#not-built-yet}

Dito aqui, em um só lugar, para que nada neste site precise ser lido com otimismo:

| | |
|---|---|
| Assinar dentro do aplicativo Android | Pronto, mas desativado no momento. [Planos](../plans.md#on-android) |
| Push para o que acontece na sua conta | Não existe. O push leva mensagens da equipe do LifeWell. [Lembretes](../features/reminders.md#push-notifications) |
| Editar uma publicação que você escreveu | Não existe. Você pode excluí-la. [Comunidade e conversas](../features/community-and-chats.md) |
| Desenhar à mão uma linha entre duas pessoas | Não existe. Uma linha vem de uma resposta a um link de árvore que você decidiu guardar, ou de um aplicativo que você conectou. [Pessoas](../domains/people.md) |
