---
title: "Excluir seu registro no LifeWell ou uma área"
description: Exclua a conta inteira ou uma das sete áreas e mantenha o restante. O que cada opção remove, o que mantém de propósito e o que não alcança.
keywords: [excluir conta LifeWell, excluir meus dados, exclusão de dados LGPD, exclusão da conta]
topics: [your-data, privacy]
sidebar_position: 2
sidebar_label: "Excluir seu registro"
---

# Excluir seu registro

`/settings` → **Seus dados**. Nessa tela, a exportação fica acima da exclusão, nessa ordem, de propósito.

## Excluir sua conta

O registro inteiro e a conta por trás dele.

O caminho é: **Seus dados** → **Exportar uma cópia** → **Excluir a conta** → digitar `DELETE` para confirmar → você sai da conta na hora, e o registro não existe mais. Um e-mail para o seu endereço diz que a conta foi excluída.

Se você paga por um plano, ele termina junto com a conta, e nada mais é cobrado. Um plano Family termina para todas as pessoas que têm uma vaga.

Na conta ativa, nada do que foi excluído fica arquivado. Backups manuais criptografados podem guardar dados anteriores até serem substituídos, como explica a página de privacidade. O aplicativo envia a solicitação ao serviço de exclusão de contas usando a sessão em que você entrou; ele não pede que você informe um identificador de conta. Se você não consegue entrar, a página pública [`/delete-account`](https://lifewellapp.com/delete-account) explica como pedir ajuda.

## Excluir uma área \{#delete-one-area}

Remova tudo o que há em Saúde, ou em Memórias, e mantenha o restante. A opção está em `/settings` → **Seus dados** → *Excluir uma área inteira* → **Escolher**.

- Ela é executada como **uma única transação**. Ou todas as tabelas são gravadas juntas, ou nenhuma é: uma área excluída pela metade, sem registro de onde a operação parou, é pior do que qualquer um dos dois resultados.
- Ela **diz quanto foi removido**: um número, somando todos os registros removidos.
- Ela grava uma linha no histórico da sua própria conta, em *Áreas que você removeu*, para que a exclusão seja algo que aconteceu, e não uma ausência que você percebe depois.
- Você precisa **digitar as palavras** que a janela mostra (`DELETE HEALTH`, `DELETE MEMORIES`), e o servidor também as confere, não só a janela. Uma confirmação que só existe na interface é uma gentileza; esta é uma barreira.

### O que cada área leva junto \{#what-each-area-takes-with-it}

| Área | O que sai |
|---|---|
| **Família e trabalho** | Suas pessoas e suas árvores, suas mensagens, suas publicações e respostas, seus pedidos de sangue, sua listagem de doador e sua listagem de profissional, e o histórico de localização guardado na sua conta |
| **Memórias** | Sua biblioteca, suas memórias e as páginas do álbum de recortes, as notas e as pastas delas. Os arquivos ficam no seu Drive |
| **Dia a dia** | O calendário e os compromissos |
| **Compartilhamento** | Todos os links, todas as respostas, todas as conexões e os comentários no que foi compartilhado |
| **Saúde** | Acompanhamentos, medicamentos e doses, condições e episódios, refeições e listas de compras, e exercícios |
| **Mente** | O diário, o humor, o sono e a energia, as sessões guiadas que você guardou e as pausas no trabalho |
| **Fases da vida** | Os dias do ciclo e a temperatura basal, e o registro, o crescimento e os marcos de cada criança |

Uma gravação do **Fale e registre** sai junto com qualquer área em que virou registro, o som e as palavras.

### Um efeito em cadeia que vale conhecer

Excluir **Família e trabalho** também remove as marcações que dizem quem está em uma foto, porque uma marcação aponta para uma pessoa que não existirá mais no registro. As fotos ficam. Essas linhas entram no número que você vê, em vez de sumirem de uma área que você não escolheu.

### As áreas “Família e trabalho” e “Compartilhamento” são excluídas separadamente \{#people-and-sharing-are-deleted-separately}

Excluir **Família e trabalho** não mexe no que você compartilha. Excluir **Compartilhamento** revoga todos os links, encerra todas as conexões e exclui todas as respostas à sua espera, e suas pessoas ficam exatamente onde estão. Limpar uma lista de contatos nunca deveria encerrar em silêncio o que seu médico pode ler. Veja [Compartilhamento](../domains/sharing.md).

### O que a exclusão de uma área mantém, de propósito

| O que fica | Por quê |
|---|---|
| Notificações | O registro das entregas abrange todas as áreas. Excluir Saúde não pode remover em silêncio um aviso sobre um compartilhamento |
| Sua chave do provedor de IA | É uma credencial da conta, não conteúdo de uma área |
| Sua conexão com o Google Drive | É uma credencial ativa e uma conexão externa. Encerrá-la é uma ação própria, nas configurações |
| O plano que você paga | Pertence à conta, seja no cartão ou pelo Google Play. Excluí-lo deixaria sem efeito um direito pelo qual você pagou |
| A medição do uso de IA | Pertence à conta, e é dela que um limite é contado |
| Uma gravação do Fale e registre que não virou registro | Não pertence a nenhuma área. Ela fica até você excluí-la, em *Suas gravações*, na página do Fale e registre, em `/voice` |
| A conversa em si | Pertence a todas as pessoas que participam dela. Suas mensagens saem com **Família e trabalho**, e ela fica para quem continua ali |

## Ocultar não é excluir

[Desativar uma área](../domains/overview.md#switching-an-area-off) mantém todas as linhas. Excluir uma área não mantém nenhuma. São dois controles em dois lugares, exatamente por isso.

## O que a exclusão não alcança

- **Arquivos no seu próprio Google Drive.** O LifeWell guarda uma referência; excluir seu registro remove essa referência. Os arquivos estão no seu Drive, e cabe a você excluí-los lá. Veja [Onde seu registro fica](./where-it-lives.md).
- **O que alguém já viu.** Uma página que estava aberta continuou aberta, e uma captura de tela é uma captura de tela. As mensagens e as publicações que você escreveu, essas saem.
- **Backups criptografados, até serem substituídos.** Eles são feitos como cópias completas, e não é possível editar uma parte.
- **Linhas de auditoria administrativa sobre sua conta.** Um registro que o próprio autor da ação pode excluir não é um registro; essas linhas duram mais do que a conta que descrevem e indicam uma ação, não o seu registro.
