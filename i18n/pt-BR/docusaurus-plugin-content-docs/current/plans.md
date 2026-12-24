---
title: "Planos: Grátis, Pro e Família"
description: "Grátis, Pro e Família: o que cada plano inclui, como funcionam as vagas do Família e as duas formas de pagar. O Pro custa US$ 9,99 por mês e o Família US$ 8,99 por vaga."
keywords: [planos LifeWell, preços LifeWell, plano gratuito, plano Pro, plano Família, vagas da família, Google Play Billing]
topics: [plans, account]
sidebar_position: 8
sidebar_label: "Planos"
---

# Planos

Três opções. A página [`/plans`](https://lifewell.aoneahsan.com/plans) no aplicativo mostra os valores atuais a partir da mesma tabela usada pelo servidor para aplicar os limites.

Os preços estão em dólares americanos.

| | Gratuito | Pro | Família |
|---|---|---|---|
| Mensal | US$ 0 | **US$ 9,99** | **US$ 8,99 por vaga** |
| Anual | US$ 0 | **US$ 99,90** | **US$ 89,90 por vaga** |
| Vagas | 1 | 1 | A partir de 3, sem limite superior |
| Pessoas que você pode registrar | 50 | Sem limite | Sem limite |
| Entradas | Sem limite | Sem limite | Sem limite |
| Armazenamento | 5 GB | 50 GB | 200 GB |
| Exportar intervalo escolhido, até 5.000 linhas por tabela | Sim | Sim | Sim |
| Links de compartilhamento somente de leitura | Sim | Sim | Sim |
| Exportações agendadas | — | Sim | Sim |
| Consultas ativas | Até 10 | Sem limite | Sem limite |
| Estimativas de IA por mês | 50 | 1.000 | 1.500 |

Família começa com três vagas: US$ 26,97 por mês pelas três. Você escolhe a quantidade na compra e distribui as vagas depois.

## Vagas da família

Uma vaga muda o plano de uma pessoa, e nada mais.

- **Quem pode receber uma vaga.** Alguém já conectado a você no LifeWell como familiar e presente no seu [Grupo da família](./domains/people.md#conexões-e-grupos). Uma pessoa desconhecida não pode recebê-la.
- **Nada é compartilhado.** Você não vê registros, entradas, pessoas ou arquivos de quem ocupa uma vaga sua, e essa pessoa não vê os seus. Você vê apenas que a vaga está ocupada e desde quando.
- **Qualquer um dos lados pode encerrá-la**, a qualquer momento.
- **Se o plano termina, todas as vagas terminam.** Os registros continuam intactos. O que ultrapassar os limites do Gratuito fica somente para leitura até que a pessoa escolha um plano próprio.

## Como o plano Gratuito foi definido

Os planos não são divididos pela quantidade de recursos do produto, mas pelo **custo de cada uso**:

- Uma linha de tabela quase não tem custo, então o Gratuito oferece 50 pessoas, entradas sem limite e links de leitura.
- Armazenamento tem custo real, embora não por toque. Por isso, é menor no Gratuito, mas existe.
- Cada estimativa de IA gera custo. Esse é o limite mais restrito, e **usar sua própria chave remove o limite em qualquer plano, inclusive o Gratuito**.
- Uma tarefa agendada exige trabalho recorrente do servidor, mesmo sem um pedido seu naquele momento. Por isso, exportações agendadas fazem parte dos planos pagos.

**Exportar está disponível em todos os planos.** Seus registros não devem ficar presos por uma cobrança.

## Duas formas de pagar

### Na web

`/profile/premium` mostra os planos e as instruções de pagamento. Pagamentos com cartão passam pela Polar, que recebe o valor como revendedora e envia as faturas. O LifeWell nunca vê o número do cartão. O plano renova até você cancelar; o cancelamento mantém o acesso até o fim do período pago. Onde estiver disponível, você também pode fazer uma transferência e nos avisar.

### No Android

No Android, as compras passam pelo **Google Play Billing**, pois o Google exige esse caminho para bens digitais. O aplicativo não leva você a outro lugar para pagar; o painel Android não mostra o preço web nem compara as duas formas.

Quando as assinaturas estão disponíveis no aplicativo, o Google Play processa a compra na sua moeda. Seu plano LifeWell acompanha sua conta, e você pode gerenciar a assinatura no Google Play.

## Como os limites são aplicados

É o servidor que recusa uma operação acima do limite. O botão não está apenas escondido: a gravação é negada pelo banco, mesmo se a solicitação não vier do aplicativo.

Os limites ficam na linha do plano e podem mudar sem uma nova versão. Os números acima são os registrados hoje.

## Concessões e prazos

Um plano concedido por administrador tem data de término e motivo. Não é possível conceder um plano já vencido, pois ele não apareceria em nenhuma tela e não produziria erro visível.

Uma [recompensa por indicação](./features/referrals.md) estende o plano pago, em vez de substituí-lo.

## Alterar ou encerrar

- **Web** — Uma assinatura por cartão renova a cada mês ou ano até você cancelar. O cancelamento mantém o plano até o fim do período pago. Uma transferência bancária compra um período e não renova sozinha: na data mostrada, o plano volta ao nível anterior, a menos que você pague por outro período.
- **Android** — gerencie ou cancele a assinatura no Google Play, onde está a transação. O LifeWell não mostra um botão próprio de cancelamento, pois o Google controla a compra; um botão sem efeito seria pior que a ausência dele.

Se o plano terminar, seus registros não mudam. Os limites do Gratuito se aplicam às novas gravações; o que você já registrou continua disponível, e a [exportação](./your-data/export.md) existe em todos os planos.
