---
title: "Lembretes: botões e horário de silêncio"
description: O que o LifeWell pode enviar a você, quando e em qual dispositivo, com três botões gerais, horário de silêncio e nenhum pedido de alarme exato.
keywords: [lembretes LifeWell, lembrete de medicamento, lembrete de compromisso, horário de silêncio, notificações no Android]
topics: [features, everyday]
sidebar_position: 2
sidebar_label: "Lembretes"
---

# Lembretes

**Configurações → Lembretes** reúne todos eles. O endereço `/profile/reminders` também leva até lá.

## Os três botões gerais

| Botão | Padrão | O que abrange |
|---|---|---|
| Lembretes de medicamentos | **Ativado** | Neste dispositivo, avisos na caixa de entrada para doses previstas e ainda não marcadas |
| Lembretes de compromissos | **Ativado** | Itens do calendário com horário e *Lembrar-me* ativado, uma hora antes: na caixa de entrada e, no Android, como alerta quando as notificações estão permitidas |
| Lembretes de bem-estar | **Desativado** | Pausa para os olhos, levantar e se movimentar e conferir a postura, nos dias e horários que você escolhe nas páginas de cada um |

Os dois primeiros começam ativados porque partem de um medicamento ou evento que você escolheu registrar. As pausas de bem-estar são interrupções opcionais e começam desativadas. Ativar um botão não cria um evento nem um lembrete diário.

Esses são os botões gerais, e cada coisa também tem o seu próprio:

- **Um medicamento** tem *Quero lembretes deste medicamento*, que começa desativado.
- **Um item do calendário** tem *Lembrar-me*, que começa ativado e passa a valer quando o item tem horário.
- **Um lembrete de pausa** é ativado na própria página. Ele só chega ao seu celular enquanto **Lembretes de bem-estar** também está ativado.

As doses e os compromissos entram na caixa de entrada quando você abre o LifeWell ou volta para ele, não enquanto ele está fechado. Os dois primeiros botões decidem se este dispositivo vai buscá-los. Eles não removem o que já está na caixa de entrada.

## Horário de silêncio

**Não interromper à noite** fica desativado até você ativar, e começa definido das 22:00 às 07:00. Uma notificação do dispositivo que cai nesse intervalo espera até ele terminar. Os avisos de doses previstas de medicamentos ficam na caixa de entrada do LifeWell, então o horário de silêncio não os retém.

O horário de silêncio é guardado **no dispositivo**, não na sua conta, e o painel diz isso onde você pode ler. Esse é o lugar certo, e não apenas o mais cômodo: a mesma pessoa pode querer notificações no celular que leva no bolso e não no tablet que fica na cozinha.

## No Android \{#on-android}

O próprio Android pode entregar os lembretes compatíveis de eventos e de bem-estar quando você permite notificações no dispositivo, inclusive com o LifeWell fechado. Os avisos de doses de medicamentos aparecem na caixa de entrada do LifeWell quando há uma dose prevista e ainda não marcada; eles não enviam notificação ao celular nem e-mail. O acompanhamento de água não agenda lembretes para beber.

**Vibração dos lembretes** faz o celular vibrar por um instante quando um lembrete chega. O Android tem uma configuração própria de vibração para o LifeWell, e um lembrete não vibra se qualquer uma das duas estiver desativada.

:::note[O LifeWell nunca pede a permissão de alarme exato]
O Android reserva os alarmes exatos a despertadores e calendários. O plugin de notificações declara essa permissão por padrão; o LifeWell a retira da compilação e agenda todos os lembretes sem hora exata. Por isso, um lembrete pode chegar alguns minutos atrasado. A alternativa era pedir uma permissão que o Google não concede a um aplicativo deste tipo, o que teria levado a uma reprovação na análise, e não a lembretes melhores.
:::

## Notificações push \{#push-notifications}

Uma notificação push é diferente de um lembrete, e vale manter as duas coisas separadas:

- **Um lembrete no dispositivo** vem de um item do calendário ou de um lembrete de pausa. Ele pode chegar com o aplicativo fechado.
- **Uma notificação push** é um comunicado que a equipe do LifeWell envia pelo OneSignal. O LifeWell não envia mensagens push automáticas sobre eventos da conta.

O push é **somente de recebimento**: o LifeWell inscreve seu dispositivo e cuida do que acontece quando você toca na notificação. Ele é ativado em cada dispositivo, nunca automaticamente.

A permissão sozinha não significa que o dispositivo esteja inscrito. **Notificações push neste dispositivo** diz qual das duas coisas você tem; na web, um dispositivo só pode se inscrever em `lifewellapp.com`. A equipe decide quando enviar um comunicado, então ativar o push não promete que uma mensagem chegará em datas regulares.

## O que um lembrete mostra

O aviso de dose prevista fica na caixa de entrada do LifeWell. No Android, um lembrete de evento compatível pode mostrar o título na tela bloqueada, onde alguém por perto pode lê-lo. As configurações de notificação do seu celular podem ocultar o conteúdo até o desbloqueio; esse controle é do Android, não do LifeWell.

## Suas notificações \{#your-notifications}

**Notificações**, abaixo de Hoje no menu, é onde o LifeWell fala com você dentro do aplicativo. O que chega ali:

| Tipo | O que informa |
|---|---|
| Lembretes | Uma dose prevista, um compromisso uma hora antes |
| Família e trabalho | O que alguém compartilhou com você, um pedido de conexão e a resposta, um convite seu que expira em três dias, uma vaga do plano Family |
| Conquistas | Uma conquista que você ganhou, uma única vez |
| Comunidade | Respostas à sua pergunta, nos grupos em que você ativou isso |
| Sistema | Um acesso em um dispositivo que sua conta não tinha usado antes, uma exportação ou gravação pronta, a decisão de um moderador, uma consulta ou um pedido de sangue e a resposta, um mês de plano que você ganhou |
| Resumo de domingo | Os sete dias encerrados no sábado, se você o ativar |

As notificações lidas são removidas após trinta dias. Remover uma delas nunca tira nada do seu registro: o medicamento, o compromisso e a foto ficam onde estão.

**Mostrar um resumo semanal no domingo**, em **Configurações → Preferências**, fica desativado até você ativar. Ele traz cada coisa que você registrou e em quantos dos sete dias encerrados no sábado, e depois o que há no seu calendário para a semana seguinte. A partir das 06:00 de domingo, ele espera por você em um cartão no topo de Hoje e em uma linha nas suas notificações. Não há nota, sequência nem comparação, ele nunca é enviado por e-mail e não faz o celular vibrar.
