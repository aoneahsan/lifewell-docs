---
title: Chaves de acesso e autenticação
description: "Como um script ou aplicativo prova que pode ler seu registro no LifeWell: chaves de acesso com escopos, OAuth para aplicativos, limites de uso e erros."
keywords: [chave de acesso LifeWell, chave de API LifeWell, autenticação da API LifeWell, OAuth LifeWell, escopos da API, limites de uso]
topics: [developers, api, security]
sidebar_position: 2
last_update:
  date: 2026-12-26
  author: Equipe LifeWell
---

# Chaves de acesso e autenticação

Uma chave de acesso, que outros produtos chamam de token de acesso pessoal, é um segredo longo que você cria em **Configurações → Outros aplicativos** e envia em cada solicitação à API como `Authorization: Bearer <key>`. Ela tem os escopos que você marcou, expira na data que você escolheu e pode ser excluída com dois toques. Um aplicativo que quer se conectar em seu nome usa o OAuth, então você nunca entrega uma chave a ele.

## Como crio uma chave? \{#how-do-i-create-a-token}

1. Abra **Configurações → Outros aplicativos → Chaves de acesso** e escolha **Criar uma chave**.
2. Diga o que vai usá-la. *Calendário da cozinha* diz mais, depois, do que *chave 1*.
3. Marque o que ela pode ver e alterar e escolha quando ela expira.
4. O LifeWell mostra a chave, com um botão para copiar. Guarde-a em um lugar seguro antes de sair da página.

Criar uma chave exige um acesso feito nos últimos 10 minutos. Se o seu for mais antigo, o LifeWell pede que você entre novamente e traz você de volta.

Depois, a lista mostra o nome de cada chave, o que ela pode fazer, os primeiros caracteres, quando foi criada, quando foi usada pela última vez e quando expira. Ela nunca mostra a chave inteira. O LifeWell envia um e-mail a você sempre que uma chave é criada, então uma que você não criou não passa despercebida.

## Posso ver uma chave de novo? \{#can-i-see-a-token-again}

Sim, até **10 minutos depois de entrar na conta**. Escolha **Revelar** na linha da chave:

- **Você entrou há menos de 10 minutos**: a chave é mostrada.
- **Você entrou há mais tempo que isso**: o LifeWell avisa e oferece **Entrar novamente para revelar**, que traz você de volta à mesma página.
- **O acesso em duas etapas está ativado**: um código do seu aplicativo autenticador substitui o novo acesso. O código com que você entrou vale por 10 minutos; um navegador que pula o código não conta.

Continuar na conta por dias é prático, e é também exatamente o que se vê em um notebook roubado. Um acesso recente é a prova de que quem pede é você. Uma chave pode ser revelada até 10 vezes por hora, e cada vez fica registrada na sua conta. Uma chave nunca é enviada por e-mail.

## O que os escopos significam?

Cada parte do seu registro tem até três escopos:

| Escopo | Permite à chave |
|---|---|
| `<part>:read` | Ler essa parte do seu registro |
| `<part>:write` | Ler essa parte, adicionar a ela e alterá-la |
| `<part>:delete` | Excluir itens dela |

Estas são as partes, com as palavras que a página usa:

| Parte do seu registro | Em um escopo | Escopos que ela tem |
|---|---|---|
| Pessoas e sua árvore genealógica | `people` | leitura, escrita, exclusão |
| Compromissos e reuniões | `calendar` | leitura, escrita, exclusão |
| Memórias | `memories` | leitura, escrita, exclusão |
| Notas | `notes` | leitura, escrita, exclusão |
| Listas de compras | `shopping` | leitura, escrita, exclusão |
| O que você acompanha | `readings` | leitura, escrita |
| Medicamentos | `medications` | leitura, escrita |
| As primeiras vezes de uma criança | `milestones` | leitura, escrita |
| Sua conta | `account` | leitura: seu nome, plano e idioma |

Nada além disso pode ser alcançado. Seu diário, suas fotos, suas conversas e o que outras pessoas compartilham com você não têm escopo.

**A exclusão nunca vem junto.** A escrita não inclui a exclusão, e os escopos de exclusão ficam separados na tela, desmarcados até você marcar um. Uma chave que tem um deles exclui na hora, sem perguntar a você de novo. Os escopos de uma chave nunca aumentam depois que ela é criada: quando precisar de mais, crie outra chave e exclua a antiga. Nenhuma chave pode ter uma permissão de administrador.

## Quanto tempo uma chave dura? \{#how-long-does-a-token-last}

Você escolhe **30 dias, 90 dias ou um ano**. Para uma chave que só consulta dados, há também **Nunca**. O LifeWell avisa você por e-mail uma semana antes de uma chave expirar. Depois dessa data, a chave não funciona mais, e as solicitações feitas com ela respondem `401`.

## Como substituo ou excluo uma chave? \{#how-do-i-replace-or-revoke-a-token}

- **Substituir** cria uma chave nova com o mesmo nome e os mesmos escopos. A antiga continua funcionando por 24 horas, mas nunca além do último dia dela, para dar tempo de trocá-la no seu script. A nova expira depois de 90 dias, qualquer que fosse o prazo da antiga; uma chave que não expira é substituída por outra que não expira.
- **Excluir** encerra uma chave na hora. A próxima solicitação feita com ela responde `401`. Toque duas vezes para confirmar; não há caixa de diálogo.

Excluir sua conta do LifeWell encerra junto todas as chaves, aplicativos conectados, webhooks e feeds.

## Como um aplicativo se conecta sem uma chave? \{#how-does-an-app-connect-without-a-token}

Pelo OAuth 2.1, o mesmo acesso que um assistente de IA usa. O aplicativo leva você à página de conexão do LifeWell, em `https://lifewellapp.com/oauth/consent`, que mostra:

- o nome do aplicativo e o endereço para onde ele levará você de volta;
- a conta LifeWell que está sendo conectada;
- o que ele pode ver, o que pode adicionar e alterar e o que pode remover, cada item com sua própria caixa de seleção. O que ele pode ver já vem marcado quando a página abre; os outros dois, não;
- um nome escolhido por você para a conexão, para que seja fácil distinguir uma da outra;
- **Permitir** e **Negar**, lado a lado.

Com o acesso em duas etapas ativado, conectar um aplicativo pede um código. A única exceção é um navegador que você pediu ao LifeWell para lembrar, desde que o aplicativo só possa consultar. O aplicativo aparece então em **Configurações → Outros aplicativos → Aplicativos conectados**, onde você pode desconectá-lo. Desconectar encerra o acesso dele na próxima solicitação, e não quando a sessão atual dele fosse terminar. Um aplicativo que pede à API para excluir algo recebe um link, não uma exclusão: nada é excluído até você confirmar no LifeWell. Mais sobre a página de conexão: [Assistentes de IA (MCP)](./mcp.md#what-does-the-consent-page-ask).

## Quais são os limites de uso? \{#what-are-the-rate-limits}

Cada chave e cada aplicativo conectado pode enviar 120 solicitações por minuto. Além disso, sua conta inteira tem um total diário que vem do seu plano (5.000 por dia no Free, 50.000 no Pro e no Family), dividido entre todas as suas chaves e aplicativos, então criar mais chaves nunca o aumenta. **O que seu plano permite**, em Configurações → Outros aplicativos, mostra o total do seu plano. Toda resposta a uma chave ou a um aplicativo válido traz:

| Cabeçalho | Significado |
|---|---|
| `RateLimit-Limit` | Solicitações permitidas no intervalo atual |
| `RateLimit-Remaining` | Solicitações restantes |
| `RateLimit-Reset` | Segundos até o início do próximo intervalo |

Ao ultrapassar o limite, a API responde `429` com o cabeçalho `Retry-After`. Espere esse número de segundos antes de tentar novamente.

Muitas solicitações no mesmo instante também podem receber `546` da plataforma de hospedagem antes de chegar ao LifeWell. Envie uma de cada vez ou poucas em paralelo; tente um `546` novamente após um segundo.

## Qual é o formato de um erro?

Todos os erros, em todas as rotas, têm a mesma estrutura:

```json
{
  "error": {
    "code": "scope_required",
    "message": "This credential needs the people:write permission.",
    "details": { "scope": "people:write" },
    "correlation_id": "…"
  }
}
```

Programe com base em `code`; `message` é para pessoas e pode mudar de redação. Cite o `correlation_id` se escrever para nós sobre um `500`: é com ele que encontramos aquela solicitação, e mais nada.

| Status | `code` | Em geral significa |
|---|---|---|
| `400` | `invalid_request` | Um campo, um filtro ou o corpo não é válido; `details` muitas vezes diz qual |
| `401` | `invalid_token` | Nenhuma chave, uma chave errada ou uma que foi excluída ou expirou |
| `403` | `scope_required` | A chave não tem um escopo de que a solicitação precisa; `details` diz qual |
| `404` | `not_found` | Nada com esse id no seu registro, inclusive o que pertence a outra pessoa |
| `405` | `method_not_allowed` | Essa parte do seu registro não aceita esse tipo de solicitação |
| `409` | `conflict` | O item já existe, ou uma das regras do próprio LifeWell o recusa; `message` diz qual |
| `413` | `payload_too_large` | O corpo tem mais de 64 KB |
| `429` | `rate_limited` | Limite de uso atingido; veja `Retry-After` |
| `500` | `internal` | Algo deu errado do nosso lado |
