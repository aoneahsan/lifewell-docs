---
title: "Planos: Free, Pro e Family"
description: "O que o Free, o Pro e o Family incluem, como funcionam as vagas do Family e as duas formas de pagar. Pro: US$ 9,99 por mês. Family: US$ 8,99 por vaga."
keywords: [planos LifeWell, preços LifeWell, plano Free, plano Pro, plano Family, vagas do plano Family, faturamento do Google Play]
topics: [plans, account]
sidebar_position: 8
sidebar_label: "Planos"
---

# Planos

São três planos. A página [`/plans`](https://lifewellapp.com/plans), no aplicativo, é a versão sempre atual desta: ela é montada a partir da mesma tabela que o servidor usa para aplicar os limites.

Os preços estão em dólares americanos.

| | Free | Pro | Family |
|---|---|---|---|
| Mensal | US$ 0 | **US$ 9,99** | **US$ 8,99 por vaga** |
| Anual | US$ 0 | **US$ 99,90** | **US$ 89,90 por vaga** |
| Vagas | 1 | 1 | 3 ou mais, sem limite máximo |
| Pessoas que você pode registrar | 50 | Sem limite | Sem limite |
| Entradas | Sem limite | Sem limite | Sem limite |
| Armazenamento | 5 GB | 50 GB | 200 GB, compartilhados entre as pessoas |
| Exportar um intervalo de datas, até 5.000 linhas por tabela | Sim | Sim | Sim |
| Links de compartilhamento somente leitura | Sim | Sim | Sim |
| Exportações programadas | — | Sim | Sim |
| Pedidos de consulta aguardando resposta | Até 10 | Sem limite | Sem limite |
| Estimativas de alimentos por IA ao mês | 50 | 1.000 | 1.500 para cada pessoa |
| Notas de IA sobre suas medições ao mês | 10 | 100 | 150 para cada pessoa |
| Gravações do Fale e registre transformadas em registros ao mês | 20 | 200 | 300 para cada pessoa |
| Como a IA pensa | Spark, rápido e leve | Pulse, raciocínio mais apurado | Surge, o raciocínio mais profundo |
| Chaves de acesso para seus próprios programas | 5 | 25 | 25 |
| Solicitações de outros aplicativos por dia | 5.000 | 50.000 | 50.000 |
| Endereços de webhook | 3 | 20 | 20 |
| Aplicativos conectados, como Claude ou ChatGPT | 3 | 10 | 10 |
| Feeds de calendário | 3 | 10 | 10 |

O Family começa com três vagas: US$ 26,97 por mês pelas três. Você escolhe a quantidade na compra e distribui as vagas depois. O Pro também passa a ter o Surge após três meses seguidos no plano.

## Vagas do plano Family \{#family-seats}

Uma vaga muda o plano em que a pessoa está, e nada mais.

- **Quem pode receber uma.** Alguém que já tem uma conexão de família com você no LifeWell e está no seu [grupo Família](./domains/people.md#connections-and-groups). Uma vaga não pode ir para uma pessoa desconhecida.
- **Ela não compartilha nada.** Você não vê o registro, as entradas, as pessoas nem os arquivos de quem ocupa uma das suas vagas, e essa pessoa não vê os seus. O que você vê é que ela ocupa uma vaga e a data em que a aceitou.
- **Qualquer um dos lados pode encerrá-la**, a qualquer momento.
- **Se o plano termina, todas as vagas terminam com ele.** Cada registro continua exatamente como está; o que estiver acima dos limites do Free fica somente leitura até a pessoa escolher um plano próprio.

## Como os limites do Free foram definidos

Os planos não se dividem pela quantidade de produto que você recebe. Eles se dividem pelo **custo de cada uso**:

- Uma linha em uma tabela não custa nada, e por isso o Free é generoso nisso: 50 pessoas, entradas sem limite, links de compartilhamento somente leitura incluídos.
- Armazenamento custa dinheiro de verdade, mas não a cada uso. Por isso ele existe no Free, só que menor.
- Uma estimativa por IA, uma nota sobre suas medições e uma gravação do Fale e registre custam dinheiro a cada toque. Por isso, têm os limites mais apertados, e **usar sua própria chave remove esses limites em qualquer plano, inclusive no Free**. Quando sua chave não é aceita, o LifeWell avisa e leva você a **Configurações → IA**; ele nunca recorre a outra chave no lugar da sua.
- Uma tarefa em horário marcado é um trabalho recorrente que ninguém pediu naquele momento. Por isso, as exportações programadas fazem parte dos planos pagos.

**A exportação está em todos os planos**, e isso não é um descuido. Um produto que guarda a sua vida e cobra para devolvê-la é um produto com um refém nas mãos.

## Duas formas de pagar

### Na web

`/profile/premium` mostra os planos e como pagar. Os pagamentos com cartão passam pela Polar, que recebe como revendedora e envia suas faturas. O LifeWell nunca vê o número do seu cartão. O plano se renova até você cancelar e, depois do cancelamento, continua até o fim do período já pago. Onde essa opção existir, você também pode fazer uma transferência e nos avisar.

### No Android \{#on-android}

No Android, as compras passam pelo **sistema de faturamento do Google Play**, porque o Google exige que produtos digitais no Android sejam vendidos dessa forma. Dentro do aplicativo, nunca há um link para pagar em outro lugar, e o painel do Android nunca mostra um preço da web nem compara os dois.

Quando o aplicativo oferece assinaturas, o Google Play cuida da compra na sua moeda. Seu plano do LifeWell acompanha sua conta, e você pode gerenciar essa assinatura no Google Play.

## O que um plano limita de fato

Quem recusa é o servidor. Um limite não é um botão escondido: se você passou do teto, quem nega a gravação é o banco de dados, não a tela. É por isso que o limite também vale para uma solicitação que não vem do aplicativo.

Os limites ficam na linha do plano, então podem mudar sem uma nova versão. Os números acima são os que os planos têm hoje.

## Concessões e datas de término

Um plano aplicado por um administrador tem sua própria data de término, e o motivo da concessão vai junto. Um plano já vencido não pode ser concedido, porque ficaria invisível em todas as telas e não informaria nenhum erro.

Uma [recompensa por indicação](./features/referrals.md) estende um plano pago em vez de substituí-lo.

## Mudar ou encerrar

- **Web** — Uma assinatura no cartão se renova a cada mês ou a cada ano até você cancelar, e o cancelamento mantém o plano até o fim do período já pago. Um pagamento por transferência bancária compra um período e não se renova sozinho: na data mostrada, o plano volta ao nível anterior, a menos que você pague por outro período.
- **Android** — gerencie ou cancele a assinatura no Google Play, que é onde a transação está. Se você cancelar por lá, o plano continua ativo até o fim do período já pago. O LifeWell não tem um botão próprio para cancelar, porque a transação está com o Google, e um botão que não faz nada é pior que nenhum botão.

Com uma assinatura no cartão, `/profile/premium` traz o restante em **Sua assinatura**:

- **Mudar para pagamento anual**, **Mudar para pagamento mensal** e o número de vagas do Family. Uma mudança gera uma cobrança ou um crédito proporcional ao restante deste período. O número de vagas não pode ficar abaixo do número de pessoas que já ocupam uma; libere uma vaga primeiro.
- **Cancelar renovação** e, para reativar a renovação antes do fim do período, **Manter meu plano**.
- Para passar do Family ao Pro, cancele a renovação e, quando o Family terminar, toque em **Mudar para Pro** no quadro desse plano.
- **Forma de pagamento e faturas**. É ali que se retoma uma assinatura pausada, e tudo o que está no seu registro permanece.

Nada muda no seu registro quando um plano termina. As novas gravações passam a seguir os limites do Free; o que você já registrou permanece, e a [exportação](./your-data/export.md) está em todos os planos.
