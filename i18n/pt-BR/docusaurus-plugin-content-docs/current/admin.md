---
title: "O painel administrativo: funções, limites e auditoria"
description: "Onze telas, três funções, um registro de auditoria em que ninguém escreve diretamente e controles que mudam limites e indicações sem uma nova versão."
keywords: [administração do LifeWell, painel administrativo, administração da plataforma, registro de auditoria, moderação, gestão de usuários]
topics: [admin]
sidebar_position: 9
sidebar_label: "O painel administrativo"
---

# O painel administrativo

`/admin`. Não faz parte do produto que as pessoas usam e está documentado aqui porque decide coisas que elas sentem: os limites dos planos, o resultado da moderação e o que um administrador pode ou não ver sobre uma conta.

## As três funções

| Função | O que alcança |
|---|---|
| **Moderador** | A fila de moderação, para leitura. Nenhuma outra tela do painel |
| **Administrador** | Tudo o que aparece abaixo |
| **Superadministrador** | O mesmo, além de tornar alguém administrador ou retirar essa função |

Ler a fila de moderação e responder a ela são **duas permissões diferentes, de propósito**. Um moderador pode ler a fila, mas não decidir. Criar uma função e dar a ela, na mesma mudança, o poder de ocultar publicações é como uma função que ninguém revisou acaba decidindo o que outras pessoas podem dizer.

## As onze telas \{#the-ten-screens}

| Tela | O que faz |
|---|---|
| `/admin` | A visão geral |
| `/admin/users` | Listar contas, dar ou retirar uma função, mudar um plano, suspender, reintegrar, excluir e alterar os limites de uma única conta |
| `/admin/plans` | Criar, editar ou retirar de oferta um plano; resolver um pedido de plano; conceder um plano com data de término ou por um link; vagas do plano Family; formas de pagamento; o que foi comprado com cartão e em um dispositivo |
| `/admin/moderation` | A fila de denúncias e a decisão sobre cada uma; os convites que as pessoas enviaram; encerrar um link compartilhado |
| `/admin/verifications` | As consultas a cadastros profissionais, os documentos de identidade das próprias pessoas e os que alguém adicionou para outra pessoa |
| `/admin/inbox` | As mensagens de quem quer participar |
| `/admin/announcements` | Escrever, publicar e encerrar avisos, inclusive divulgações de outros produtos |
| `/admin/content` | O catálogo de bem-estar e os tipos de acompanhamento do sistema |
| `/admin/settings` | Configurações da plataforma, modo de manutenção, botões que ativam ou desativam recursos, os dois botões de pagamento, os números das indicações, quanto tempo um pedido de consulta espera, o endereço de contato |
| `/admin/releases` | A versão que todas as pessoas precisam usar e o motivo |
| `/admin/audit` | O registro de auditoria |

Todas as operações administrativas por trás dessas telas recusam um usuário comum, e quem recusa é o servidor, não a tela.

## O que um administrador não pode ver

**Seu registro.** A lista de contas e os detalhes de uma conta devolvem um conjunto fixo de colunas permitidas, e nenhuma delas é de saúde. Administrar uma conta nunca significa ler um diário.

O que um administrador vê é o que foi entregue para ser visto: uma publicação que alguém denunciou, um comprovante de pagamento, as fotos de um documento de identidade. Cada abertura de um documento ou de um comprovante fica no registro de auditoria. Um link compartilhado é identificado ali só pelos oito primeiros caracteres do endereço, então ninguém pode abri-lo a partir do painel.

Mais duas coisas que ele não vê, de propósito:

- **O token de uma compra no Google Play e o recibo bruto** ficam fora das colunas que o painel pode ler. Um é uma credencial perante o Google; o outro é o recibo inteiro, e nenhum dos dois responde *quando isto termina*.
- **As indicações não podem ser listadas de forma alguma.** A única regra de leitura vale para as linhas da própria pessoa, então um administrador não pode percorrê-las.

## O registro de auditoria

`/admin/audit`. As linhas chegam **somente** das funções do servidor que realizam uma ação. Ninguém tem permissão para inserir, alterar ou excluir: um registro em que o autor da ação pode escrever é um registro que ele pode falsificar, e um registro que ele pode excluir não é um registro.

Duas consequências que vale dizer:

- Excluir uma conta grava **primeiro** a linha de auditoria e recusa a exclusão se essa gravação falhar.
- As linhas de auditoria duram mais do que a conta que descrevem. Elas indicam uma ação, não o registro sobre o qual ela foi feita.

## O que o painel faz e as pessoas sentem

- **Os limites dos planos são linhas, não código.** Um limite pode mudar sem uma nova versão, e um plano novo também. O painel se recusa a salvar um plano pago que seja pior que o Free, e essa verificação acontece no banco de dados, na mesma transação.
- **A concessão de um plano leva uma data de término e um motivo**, e uma concessão que já venceu é recusada, porque ficaria invisível em todas as telas e não informaria nenhum erro.
- **Uma decisão de moderação sempre traz um motivo por escrito.** Ele fica guardado com a denúncia e no registro de auditoria.
- **Uma verificação indica o cadastro em que foi feita**, e uma afirmação que não indica nenhum cadastro só pode ser recusada.
- **Uma exceção nos limites de uma conta leva uma nota**, porque uma exceção que ninguém consegue explicar é uma que ninguém ousa remover.

## Dois controles que fazem menos do que parecem

Ditos aqui, e não escondidos, porque é fácil esperar demais dos dois:

- **Desativar um recurso não bloqueia nenhuma gravação.** Isso tira a entrada do menu e a tela. É apresentação, nunca proteção.
- **O modo de manutenção é uma cortesia, não uma barreira.** Ele muda o que o produto mostra; não fecha o banco de dados.

## A única coisa sem tela

Anular uma indicação é uma função do servidor sem interface, então isso é feito diretamente no banco de dados. Ela recusa se não houver um motivo, porque uma anulação que ninguém consegue explicar é uma que ninguém ousa desfazer.
