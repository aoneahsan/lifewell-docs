---
title: "LifeWell no Android: o que esperar"
description: "O LifeWell no Android: o mesmo aplicativo e o mesmo registro da web, pelo Google Play. Android 9 ou superior, permissões, lembretes e atualizações."
keywords: [LifeWell Android, permissões do Android, permissão de contatos, minsdk 28, Capacitor Android, Google Play]
topics: [platforms, android]
sidebar_position: 2
sidebar_label: "Android"
---

# Android

O mesmo aplicativo da versão web, empacotado com o Capacitor. A mesma conta, o mesmo registro.

| | |
|---|---|
| Identificador do aplicativo | `com.aoneahsan.lifewell` — permanente |
| Versão mínima | **Android 9 (API 28)** |
| Versão atual | **3.32.0**; confira no Google Play a versão disponível para o seu dispositivo |
| Distribuição | [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.lifewell) |

:::note[A versão mínima é o Android 9]
O SDK mínimo da compilação é o 28, que corresponde ao Android 9. Um dispositivo abaixo disso não consegue instalar o aplicativo, e o Play esconde a página em vez de explicar o motivo.
:::

## Permissões \{#permissions}

O aplicativo explica as permissões que declara em [`/permissions`](https://lifewellapp.com/permissions).

| Permissão | Para quê |
|---|---|
| Câmera | Tirar uma foto ou digitalizar um documento direto para suas memórias, ou fotografar uma receita ou um resultado de exame direto para seu registro. Pedida na primeira vez que você toca em *Tirar uma foto*; se recusar, ainda pode escolher um arquivo do dispositivo |
| Microfone | O que você diz no Fale e registre, enquanto grava e só enquanto grava. Pedida na primeira vez que você toca em gravar; se recusar, pode digitar |
| Localização para buscar profissionais | Sua posição enquanto a página de profissionais está aberta, para ordenar por distância. Pedida quando você toca em *Usar minha localização*, e nunca armazenada |
| Localização em segundo plano | Só depois que você ativa o [registro de localização](#location-recording). O Android pede primeiro a localização aproximada e depois a permissão para continuar registrando com o LifeWell fechado |
| Serviço de registro de localização e o tipo dele | Mantém uma notificação do Android visível enquanto o registro está ativo e informa ao Android que o serviço lê posições aproximadas. Vem instalado com o aplicativo, sem pedido próprio |
| Leitura de contatos | O único contato que você escolhe ao tocar em **Contatos** ao lado de um número de telefone, com o nome e os números, para que o número escolhido entre no campo. Pedida quando você toca em Contatos, nunca ao iniciar |
| Alteração de contatos | Nada. O Android concede a leitura e a alteração de contatos como uma única permissão; o LifeWell só lê e nunca adiciona, altera ou remove um contato |
| Notificações | Mostrar os lembretes de compromissos e de bem-estar que você ativou |
| Receber notificações | Receber um comunicado da equipe pelo OneSignal; o serviço de entrega do Google o leva até o seu dispositivo |
| Contador no ícone do aplicativo | Mostrar quantas notificações estão esperando, nos celulares cuja tela inicial permite isso |
| Internet | Sincronizar seu registro |
| Estado da rede | Saber se isso é possível e avisar, em vez de falhar em silêncio |
| Iniciar com o dispositivo | Para que os lembretes e a limpeza, após 90 dias, dos pontos de localização guardados no dispositivo continuem valendo depois de uma reinicialização. Ela não inicia o registro de localização |
| Ativar o celular para um lembrete | Para que um lembrete possa aparecer enquanto o celular está inativo |
| Compras pelo Google Play | Permitir que você assine um plano pago pelo Google Play, se quiser |
| Identificador de publicidade | Declarado, mas não usado; veja abaixo |

### Registro de localização \{#location-recording}

`/people/location-tracking` fica **desativado até você ativar** e registra a partir da versão 3.32.0. Os pontos ficam neste dispositivo, a menos que você também mantenha uma cópia na sua conta. Você pode ver o histórico e excluí-lo quando quiser, com o registro ativado ou não. Mais em [Histórico de localização](../features/maps.md#location-history).

### O que ele nunca pede \{#what-it-never-asks-for}

- SMS, histórico de chamadas e estado do telefone.
- Acesso amplo às suas fotos, vídeos ou arquivos.
- Serviços de acessibilidade e outras APIs de privilégio elevado.
- Alarmes exatos, como explica a próxima seção.
- Sua impressão digital ou seu rosto. O **Bloqueio do aplicativo** é um código de quatro a seis dígitos, guardado neste dispositivo.

Se você recusar o acesso aos contatos, basta digitar o número: todos os campos de telefone funcionam das duas formas. Sua lista de contatos nunca é enviada, pesquisada ou armazenada.

### Duas que são removidas de propósito

A biblioteca de notificações declara `SCHEDULE_EXACT_ALARM` e `USE_EXACT_ALARM` no próprio manifesto dela. O LifeWell **retira as duas** da compilação.

O Android reserva os alarmes exatos a despertadores e calendários. Mantê-los exigiria pedir uma permissão que o Google não concede a um aplicativo deste tipo, e, no Android 12 e posteriores, uma chamada de agendamento sem ela abre a tela *Alarmes e lembretes* das configurações do sistema, em vez de agendar alguma coisa. Por isso, todos os lembretes são agendados sem hora exata e podem chegar alguns minutos atrasados.

### O identificador de publicidade

Ele é declarado, mas não usado. O Android devolve um identificador vazio a um aplicativo que não pede isso na instalação; por isso ele é declarado agora, em vez de surgir discretamente em uma atualização futura, e nada nesta versão o lê. **Não há rede de publicidade no aplicativo** nem código de anúncios de terceiros.

## O que a versão Android acrescenta \{#what-the-android-build-adds}

- **Lembretes locais** para itens do calendário e pausas no trabalho, entregues pelo próprio Android, então eles chegam com o aplicativo fechado. Veja [Lembretes](../features/reminders.md).
- **Acesso nativo à conta**, com a sessão no cofre de chaves do sistema, e não no armazenamento web.
- **Registro de localização**, como descrito acima, e o botão **Contatos** ao lado de um número de telefone.
- **A janela de compartilhamento do próprio celular** para uma [lista de compras](../features/shopping-list.md).
- **Ele abre sem conexão** e mostra a mensagem de falta de conexão, o que uma aba fechada do navegador não consegue. Veja [Uso sem conexão e sincronização](../concepts/offline-and-sync.md).

## Push e Google Play Billing

### Notificações push \{#push-notifications}

Se você ativa o push e a inscrição do dispositivo fica ativa, o LifeWell pode receber um comunicado da equipe pelo OneSignal. O aplicativo não envia push automaticamente por eventos da conta. O push é à parte dos lembretes locais, que o Android agenda no dispositivo. Veja [Lembretes](../features/reminders.md#push-notifications).

### Google Play Billing

Assinar dentro do aplicativo está pronto, mas **desativado no momento**. **Seu plano** mostra o plano em que você está e o que ele inclui, e um plano assinado na web funciona aqui do mesmo jeito. Quando a assinatura estiver ativada, o Google Play cuidará da compra na sua moeda, e o LifeWell a conferirá com o Google antes de mudar seu plano. Veja [Planos](../plans.md#on-android).

## Atualizações remotas \{#over-the-air-updates}

O LifeWell usa pacotes assinados do Native Update em instalações Android compatíveis. O aplicativo verifica um pacote antes de aplicá-lo e pode manter uma atualização aplicada depois de reiniciar do zero. A chave pública de assinatura é incluída na compilação nativa, então uma instalação mais antiga, sem essa chave, não pode ganhar as atualizações remotas depois. O código nativo e as permissões continuam chegando pelo Google Play. O registro de versões do aplicativo também avisa quando uma versão mais nova exige uma atualização.

## iOS

[Removido em 16/07/2026.](./ios.md)
