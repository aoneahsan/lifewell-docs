---
title: O formato do arquivo exportado
description: "O que há em uma exportação do LifeWell, campo por campo e tabela por tabela: o cabeçalho JSON, o arquivo CSV, o que o PDF omite e o que nunca entra."
keywords: [formato de exportação do LifeWell, esquema JSON, exportação CSV, importar dados do LifeWell, portabilidade de dados]
topics: [reference, export, your-data]
sidebar_position: 1
---

# O formato do arquivo exportado

Esta página descreve o arquivo que [Exportar uma cópia](../your-data/export.md) gera, para que outro aplicativo possa lê-lo sem adivinhar.

Não é um formato do LifeWell. JSON é JSON, e o arquivo compactado é um zip comum de arquivos CSV comuns.

## Os três arquivos

| Formato | Nome do arquivo | Tipo de mídia | Alcance |
|---|---|---|---|
| JSON | `lifewell-export-<YYYY-MM-DD>.json` | `application/json` | Intervalo escolhido; 5.000 linhas por tabela |
| CSV | `lifewell-export-<YYYY-MM-DD>.zip` | `application/zip` | Intervalo escolhido; 5.000 linhas por tabela |
| PDF | `lifewell-export-<YYYY-MM-DD>.pdf` | `application/pdf` | Resumo; veja abaixo |

A data é a do seu próprio dia local, não a de um servidor. O nome fica em ASCII e tem a mesma forma em todos os idiomas, porque é algo que você vai procurar em uma pasta de downloads.

Uma [cópia programada](../your-data/export.md#scheduled-exports) é sempre JSON, e é o mesmo documento. Ela é feita do nosso lado, e não no seu dispositivo, então o dia no nome dela é o dia em UTC.

## O documento JSON

Um objeto. Um cabeçalho pequeno e, depois, uma chave por tabela, cada uma com uma lista de linhas.

```json
{
  "exportedAt": "2026-12-26T11:04:22Z",
  "schema": 1,
  "range": { "from": "2026-01-01", "to": "2026-12-26" },
  "rowCap": 5000,
  "truncated": ["metric_entries"],
  "profile": { "id": "…", "display_name": "…" },
  "conditions": [],
  "medications": [ { "…": "…" } ]
}
```

| Campo do cabeçalho | Tipo | Significado |
|---|---|---|
| `exportedAt` | Texto ISO 8601, UTC | Quando o arquivo foi criado |
| `schema` | Número | A versão do formato. Hoje, **1** |
| `range.from` / `range.to` | Data ISO | O intervalo que você escolheu. Uma ponta em aberto aparece como `1900-01-01` ou `9999-12-31`, e **Tudo** tem as duas |
| `rowCap` | Número | O limite por tabela que foi aplicado: **5000** |
| `truncated` | Lista de nomes de tabelas | As tabelas que atingiram o limite. Vazia significa que nada foi cortado |
| `profile` | Objeto ou `null` | A linha do seu perfil, levada inteira, e não como uma lista de uma linha |

Três coisas que vale saber antes de escrever um leitor:

- **Uma tabela sem linhas é uma lista vazia, não uma chave ausente.** `"meals": []` é uma afirmação; a falta da chave `meals` seria uma pergunta.
- **`truncated` é o único sinal de que um arquivo está incompleto.** Leia esse campo antes de concluir que alguém não tem histórico.
- **O JSON é formatado com recuo**, de dois espaços. É um arquivo feito para ser aberto e pesquisado, e uma única linha de oito megabytes não é algo que um editor de texto abra bem.

## O arquivo compactado de CSV

Um zip com **um `.csv` por tabela**, chamado `<table>.csv`. As colunas são as da própria tabela. Não há arquivo de cabeçalho: uma tabela com 5.000 linhas é uma que atingiu o limite.

| Detalhe | Valor |
|---|---|
| Fim de linha | CRLF, conforme RFC 4180 |
| Codificação | UTF-8 **com marca de ordem de bytes** |
| Aspas | RFC 4180: aspas duplicadas; campos com `"`, `,`, CR ou LF ficam entre aspas |
| Célula vazia | `null` e `undefined` viram uma célula vazia |
| Valores aninhados | Ficam inteiros, como JSON dentro da célula, em vez de espalhados por várias linhas |

Duas escolhas feitas de propósito que, sem explicação, parecem defeitos:

- **Uma tabela sem linhas também ganha um arquivo**, com `id` como único cabeçalho. Um arquivo ausente não se distingue de uma exportação que falhou; um cabeçalho sozinho prova que a tabela foi considerada.
- **Uma célula cujo texto começa com `=`, `+`, `-`, `@`, uma tabulação ou um retorno de carro recebe um apóstrofo na frente.** As planilhas tratam esses caracteres como o começo de uma fórmula. O que está no arquivo foi escrito por você, então isso não é uma proteção contra pessoas estranhas; é uma proteção para quem recebe o arquivo de você, muitas vezes um médico. Remova o apóstrofo inicial se você for processar o arquivo, e não apenas abri-lo.

A marca de ordem de bytes está ali porque o Excel no Windows lê um arquivo UTF-8 sem marca na codificação local, o que estraga qualquer nome com acento justamente na ferramenta para a qual esse formato existe.

## Todas as tabelas do arquivo

Setenta e duas tabelas, agrupadas e nomeadas como na página de exportação. No arquivo JSON, seu perfil fica em `profile`, e não em `profiles`.

- **Intervalo**: as linhas marcadas *Com data* respeitam o intervalo de datas que você escolheu. As marcadas *Permanente* sempre entram, porque uma dose sem nenhum medicamento ligado a ela parece perda de dados.
- **No PDF**: *Lista completa* imprime as linhas. *Só a contagem* imprime quantas são, e não as linhas. *Fora do PDF* significa exatamente isso.

Algumas colunas ficam de fora da tabela delas: o hash que o LifeWell guarda do endereço de um link de compartilhamento, as fotos de um documento de identidade, a conta de alguém que você convidou, os números do próprio provedor de pagamento em uma assinatura por cartão e qual pessoa da nossa equipe decidiu algo. `voice_notes` guarda as palavras de uma gravação; a gravação em si fica na sua conta.

### Saúde

| Tabela | Conteúdo | Intervalo | No PDF |
|---|---|---|---|
| `conditions` | Condições de saúde | Permanente | Lista completa |
| `condition_episodes` | Episódios | Com data | Lista completa |
| `medications` | Medicamentos | Permanente | Lista completa |
| `medication_doses` | Doses de medicamentos | Com data | Só a contagem |
| `metric_entries` | Medições registradas | Com data | Só a contagem |
| `user_metric_settings` | Configurações dos acompanhamentos | Permanente | Lista completa |
| `metric_definitions` | Tipos de acompanhamento | Permanente | Lista completa |
| `meals` | Refeições | Com data | Só a contagem |
| `saved_meals` | Refeições guardadas | Permanente | Fora do PDF |
| `saved_meal_items` | Itens de refeições guardadas | Permanente | Fora do PDF |
| `eating_windows` | Janela de alimentação | Permanente | Lista completa |
| `shopping_lists` | Listas de compras | Permanente | Fora do PDF |
| `shopping_list_items` | Itens de listas de compras | Permanente | Fora do PDF |
| `movement_sessions` | Atividades físicas | Com data | Só a contagem |
| `wellness_breaks` | Pausas de bem-estar | Com data | Fora do PDF |
| `wellness_nudges` | Lembretes de bem-estar | Permanente | Fora do PDF |

### Mente

| Tabela | Conteúdo | Intervalo | No PDF |
|---|---|---|---|
| `journal_entries` | Entradas do diário | Com data | Fora do PDF |
| `mind_sessions` | Sessões guiadas | Com data | Só a contagem |

### Fases da vida

| Tabela | Conteúdo | Intervalo | No PDF |
|---|---|---|---|
| `cycle_days` | Dias do ciclo | Com data | Só a contagem |
| `babies` | Crianças | Permanente | Lista completa |
| `baby_growth` | Medições de crescimento | Permanente | Lista completa |
| `baby_logs` | Registros da criança | Com data | Só a contagem |
| `baby_milestones` | Marcos do desenvolvimento | Permanente | Lista completa |

### Família e trabalho \{#people}

| Tabela | Conteúdo | Intervalo | No PDF |
|---|---|---|---|
| `people` | Pessoas | Permanente | Lista completa |
| `person_edges` | Vínculos | Permanente | Fora do PDF |
| `connections` | Conexões | Permanente | Lista completa |
| `connection_prefs` | Configurações das conexões | Permanente | Fora do PDF |
| `share_links` | Compartilhamentos | Permanente | Lista completa |
| `share_submissions` | Informações enviadas por um link compartilhado | Permanente | Fora do PDF |
| `connection_grants` | Quem pode ver cada item | Permanente | Fora do PDF |
| `access_comments` | Comentários que você escreveu | Permanente | Fora do PDF |
| `community_members` | Grupos dos quais você participa | Permanente | Fora do PDF |
| `posts` | Publicações na comunidade | Permanente | Lista completa |
| `post_replies` | Respostas na comunidade | Permanente | Fora do PDF |
| `blocks` | Pessoas bloqueadas por você | Permanente | Fora do PDF |
| `chats` | Conversas | Permanente | Fora do PDF |
| `chat_members` | Participantes de cada conversa | Permanente | Fora do PDF |
| `messages` | Mensagens que você enviou | Permanente | Fora do PDF |
| `message_hides` | Mensagens ocultadas por você | Permanente | Fora do PDF |
| `professionals` | Seu cadastro profissional | Permanente | Lista completa |
| `professional_claims` | Informações profissionais que você nos enviou | Permanente | Fora do PDF |
| `professional_slots` | Horários oferecidos por você | Permanente | Fora do PDF |
| `professional_verifications` | Verificações de cadastro profissional | Permanente | Fora do PDF |
| `blood_donor_profiles` | Seu cadastro de doador de sangue | Permanente | Lista completa |
| `blood_requests` | Pedidos de sangue que você enviou | Permanente | Lista completa |

### Memórias

| Tabela | Conteúdo | Intervalo | No PDF |
|---|---|---|---|
| `memories` | Memórias | Permanente | Fora do PDF |
| `scrapbook_items` | Itens do álbum de recortes | Permanente | Fora do PDF |
| `media_files` | Itens de mídia | Permanente | Só a contagem |
| `media_albums` | Álbuns | Permanente | Lista completa |
| `media_people` | Pessoas em fotos | Permanente | Fora do PDF |
| `tags` | Etiquetas | Permanente | Lista completa |
| `taggables` | Itens com etiquetas | Permanente | Fora do PDF |

### Dia a dia

| Tabela | Conteúdo | Intervalo | No PDF |
|---|---|---|---|
| `notes` | Notas | Permanente | Fora do PDF |
| `voice_notes` | Notas de voz | Permanente | Fora do PDF |
| `note_folders` | Pastas de notas | Permanente | Fora do PDF |
| `location_points` | Locais salvos | Permanente | Só a contagem |
| `location_settings` | Configurações de localização | Permanente | Lista completa |
| `events` | Calendário | Com data | Lista completa |
| `event_checklist_items` | Notas de compromissos | Permanente | Fora do PDF |
| `reminder_schedules` | Lembretes | Permanente | Lista completa |

### Seu perfil e suas configurações \{#your-account}

| Tabela | Conteúdo | Intervalo | No PDF |
|---|---|---|---|
| `profiles` | Seu perfil | Permanente | Lista completa |
| `notifications` | Mensagens enviadas a você | Com data | Fora do PDF |
| `export_runs` | Exportações anteriores | Permanente | Fora do PDF |
| `export_schedules` | Exportações programadas | Permanente | Fora do PDF |
| `plan_grant_requests` | Solicitações de plano | Permanente | Fora do PDF |
| `user_activity_days` | Totais diários de atividade | Permanente | Fora do PDF |
| `campaign_attributions` | Origem do seu cadastro | Permanente | Fora do PDF |
| `billing_subscriptions` | Assinatura por cartão | Permanente | Fora do PDF |
| `referrals` | Pessoas que você convidou | Permanente | Fora do PDF |
| `referral_rewards` | Benefícios obtidos com seus convites | Permanente | Fora do PDF |
| `account_audit` | Alterações na sua conta | Com data | Fora do PDF |
| `national_ids` | Documento nacional de identidade | Permanente | Fora do PDF |

## O que cada formato deixa de fora \{#what-each-format-leaves-out}

**JSON e CSV têm todas as tabelas acima, no intervalo que você escolheu.** As linhas com data fora dele não entram, e uma tabela para em 5.000 linhas. Nenhum dos dois arquivos pode ser enviado para restaurar uma conta LifeWell.

**O PDF é um resumo, e é essa a ideia.** Um PDF é um documento que as pessoas imprimem, entregam em uma recepção e deixam em cima de uma mesa. Por isso ele leva o que um profissional de saúde lê de verdade, no idioma e nas unidades em que você usa o LifeWell:

- **Lista completa**: o que você anota uma vez e consulta de novo. São as condições e seus episódios, medicamentos, tipos e configurações dos acompanhamentos, janela de alimentação, crianças, medições de crescimento, marcos do desenvolvimento, pessoas, conexões, compartilhamentos, publicações na comunidade, seu cadastro profissional, seu cadastro de doador de sangue, pedidos de sangue que você enviou, álbuns, etiquetas, configurações de localização, calendário, lembretes e seu perfil. Uma tabela imprime no máximo **60 linhas** e depois diz que há mais.
- **Só a contagem**: o que cresce todos os dias. São as medições registradas, doses de medicamentos, refeições, atividades físicas, dias do ciclo, registros da criança, sessões guiadas, itens de mídia e locais salvos. Quarenta linhas de quatro mil são uma amostra, e uma amostra em um documento com o título *seu registro* engana justamente a pessoa para quem ele existe.
- **Fora do PDF**: o diário, as memórias, as notas, os itens do álbum de recortes, as mensagens, as respostas na comunidade e tudo o mais que alguém escreveu para si.

:::warning[O diário nunca está no PDF, e isso não é uma preferência]
Todo o resto desta página é uma escolha sobre o que é útil. O diário é a única parte do LifeWell que não pode sair em uma folha de papel que alguém deixa sobre uma mesa. Ele está no JSON e no CSV, que são arquivos que você abre por conta própria.
:::

## O que nenhum formato contém

Oito itens e o motivo de cada um.

| Ausente | Motivo |
|---|---|
| **Os próprios arquivos de fotos e vídeos** | Eles ficam no seu próprio Google Drive, não nos nossos servidores. O arquivo leva todas as legendas, datas, álbuns e um link |
| **Dados que outra pessoa compartilhou com você** | O registro de outra pessoa é dela. Você pode vê-lo enquanto ela permitir, mas não pode levar uma cópia |
| **Itens que você excluiu** | O arquivo é uma cópia do seu registro como ele está agora. Os backups criptografados mais antigos ficam à parte e não entram |
| **Nossos registros operacionais** | Horários de acesso, tipos de dispositivo, relatórios de falhas e contadores de limite de uso. Dizem respeito ao serviço, não à sua vida. Você ainda pode pedi-los: a [Política de Privacidade](https://lifewellapp.com/privacy) diz como |
| **Uma senha** | Não existe. Você entra com o Google |
| **O endereço de um link de compartilhamento** | Quem tem o endereço pode abrir o que você compartilhou. O arquivo diz quais links você criou, o que cada um mostra e quando foi aberto pela última vez |
| **Sua chave pessoal de IA** | Ela é guardada com criptografia, e uma credencial ativa não deve estar em um arquivo que você deixa em uma pasta de downloads |
| **Quanto você usou a IA** | O contador mensal mede o uso de um serviço. Ele não faz parte do seu registro |

Mais algumas coisas ficam retidas. A maioria é uma credencial ou pertence a outra pessoa.

| Retido | Motivo |
|---|---|
| Suas chaves de acesso, aplicativos conectados, endereços de webhook, feeds de calendário, códigos de recuperação e navegadores lembrados | Cada um é um caminho até o seu registro. Você cuida deles em **Configurações** |
| Sua conexão com o Google Drive | Ela contém um token de renovação ativo |
| Uma compra no Google Play | Ela contém um token de compra que o Google aceita. O plano que ela deu a você está no seu perfil |
| As outras pessoas em um plano Family | São contas de outras pessoas |
| Os dados de contato de uma pessoa doadora de sangue | São liberados uma vez, para uma só pessoa, e quem doa pode retirá-los. Uma linha em um arquivo não é nem uma coisa nem outra |
| As fotos de um documento de identidade que você adicionou para alguém | São guardadas para uma verificação por administradores do LifeWell, e o aplicativo também não as mostra de novo a você |
| As denúncias que você fez sobre uma publicação | Ninguém pode lê-las de volta, nem você. Uma fila de moderação que vaza por um download é o mesmo vazamento com um passo a mais |
| Os avisos que você fechou | Dizem qual aviso você fechou e não contêm nada que você escreveu |

A lista de planos, os grupos da comunidade e o banco de dados de alimentos são iguais para todo mundo, então também não estão no arquivo.

## Ler o arquivo de volta

Não há importação. Nada no LifeWell lê um destes arquivos de volta.

O formato está documentado para que **outra coisa** possa ler: um script, uma planilha, outro aplicativo ou você, daqui a cinco anos, com um editor de texto. Duas propriedades tornam isso viável, e as duas são de propósito:

1. Todo identificador no arquivo é o nome que o próprio banco de dados usa, então uma tabela ou uma coluna significa a mesma coisa no JSON, no CSV e nesta página.
2. O cabeçalho do JSON cita os próprios limites. Um arquivo incompleto diz que está incompleto.

## Quando esta página muda

Quando o LifeWell ganha uma tabela nova, um teste no aplicativo falha até que ela esteja no arquivo ou seja citada com o motivo de não estar. Esta página é atualizada à mão; a última comparação com o aplicativo foi em 26 de dezembro de 2026.

Se você está escrevendo um leitor, baseie-se em `schema`. Hoje ele é `1` e vai aumentar antes que qualquer coisa na estrutura acima mude de significado.
