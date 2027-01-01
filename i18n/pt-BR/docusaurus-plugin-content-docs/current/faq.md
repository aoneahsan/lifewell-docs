---
title: Perguntas frequentes
description: "Respostas ao que as pessoas perguntam antes de confiar a vida a um aplicativo: preço, privacidade, exportação, uso sem conexão e o que ele não faz."
keywords: [perguntas LifeWell, LifeWell é gratuito, privacidade LifeWell, exportar dados, excluir conta, vagas do plano Family, permissão de contatos, favoritos]
topics: [faq]
sidebar_position: 10
---

# Perguntas frequentes

## É um aplicativo de saúde?

Não. O LifeWell reúne as pessoas e os momentos da sua vida em um só lugar. Você começa por você, adiciona quem importa e guarda o que sabe sobre essas pessoas e os momentos que vocês compartilham. Todo o resto que o LifeWell guarda está ali para ajudar sua vida a ir bem. São [sete áreas](./domains/overview.md): pessoas, memórias, dia a dia e compartilhamento, com saúde, mente e fases da vida ao redor, e **você** no meio delas. Saúde é uma das sete. Não é o centro do aplicativo.

Quem o apresenta como um aplicativo de saúde descreve outro produto.

## Quanto custa?

Há um plano gratuito, o Free, e dois pagos, com preços em dólares americanos: o Pro custa US$ 9,99 por mês ou US$ 99,90 por ano, e o Family custa US$ 8,99 por vaga ao mês ou US$ 89,90 por vaga ao ano, a partir de três vagas. Os pagamentos com cartão passam pela Polar, que recebe como revendedora e envia suas faturas. Quando o aplicativo oferece assinaturas, o Google Play cuida da compra na sua moeda. A comparação completa está em [Planos](./plans.md).

**A exportação está em todos os planos, inclusive no Free.** Um produto que guarda a sua vida e cobra para entregar uma cópia dela é um produto com um refém nas mãos.

## O que uma vaga do plano Family dá a quem a ocupa?

Os limites do plano Family, e nada de quem paga. Uma vaga não compartilha registro, entrada, pessoa nem arquivo em nenhuma direção; quem paga vê apenas que você ocupa uma vaga e a data em que a aceitou. Uma vaga só pode ir para alguém que já tem uma conexão de família com quem paga. Qualquer um dos dois pode encerrá-la e, se o plano termina, todas as vagas terminam: o que estiver acima dos limites do Free fica somente leitura. Veja [Vagas do plano Family](./plans.md#family-seats).

## Posso levar meu registro embora?

Sim. Escolha um intervalo de datas e baixe os dados do registro em JSON ou CSV, ou um resumo em PDF. Cada tabela tem o limite de 5.000 linhas por exportação. [A página do formato](./reference/export-format.md) diz o que cada arquivo contém.

Uma cópia que você baixa é montada na página que está aberta, e nada dela fica do nosso lado. No Pro e no Family, você também pode pedir uma cópia programada. Quem cria essa é o próprio LifeWell, que a guarda por sete dias. Veja [Exportar uma cópia](./your-data/export.md#scheduled-exports).

## Posso excluir tudo?

Você pode excluir a conta ativa em **Configurações → Seus dados**, depois de confirmar a ação. Backups manuais criptografados podem guardar dados anteriores até serem substituídos. Se você não conseguir entrar, a página pública [`/delete-account`](https://lifewellapp.com/delete-account) explica como pedir ajuda. Veja [Excluir seu registro](./your-data/delete.md).

Você também pode excluir uma área e manter o resto, em **Configurações → Seus dados → Excluir uma área inteira**. O aplicativo diz quantos registros foram removidos. Veja [Excluir uma área](./your-data/delete.md#delete-one-area).

## Funciona sem conexão?

O LifeWell faz uma pausa quando a conexão cai. Com **Continuar registrando sem conexão** ativado, você pode optar por seguir registrando neste dispositivo água, humor, passos, um dia do ciclo ou um episódio de uma condição, até a conexão voltar. As páginas não ficam guardadas para uso sem conexão. Veja [Uso sem conexão e sincronização](./concepts/offline-and-sync.md).

## Onde ficam minhas fotos?

No **seu próprio Google Drive**, com uma permissão que alcança só os arquivos criados pelo LifeWell. Guardamos uma referência ao arquivo, não o arquivo. Veja [Onde seu registro fica](./your-data/where-it-lives.md).

## Tem criptografia de ponta a ponta?

Não, e seria fácil dar a entender o contrário. Seu registro é criptografado em trânsito e em repouso pelo provedor do banco de dados, e esse banco de dados consegue lê-lo. Nada dele é vendido, e não há rede de publicidade no produto.

## Ele vai me encher de avisos?

Só até onde você pedir. Um medicamento avisa na caixa de entrada do LifeWell depois que você marca o lembrete dele, e nunca por notificação do celular nem por e-mail. Um item do calendário com horário pode avisar uma hora antes, no Android, se você permitir notificações. As pausas no trabalho ficam desativadas até você ativá-las, e o acompanhamento de água não cria lembretes para beber. Veja [Lembretes](./features/reminders.md).

Não há sequência para manter, pontuação nem classificação. As **Conquistas** contam o que está no seu próprio registro, e um botão as esconde. O resumo semanal de domingo fica desativado até você ativá-lo e não diz como foi sua semana. Um registro com lacunas ainda é um registro.

## Existe aplicativo para iPhone?

Não. [O iOS foi removido em 16 de julho de 2026](./platforms/ios.md) e volta quando houver uma conta de desenvolvedor da Apple. O aplicativo web funciona no Safari e é o mesmo aplicativo.

## Existe extensão de navegador?

Não. A extensão [nunca foi publicada em uma loja de navegador](./platforms/browser-extension.md), então não há nada para instalar. O aplicativo web abre em qualquer navegador atual.

## Por que o Android pede acesso aos meus contatos?

Porque você tocou em **Contatos** ao lado de um número de telefone, e só nesse momento. O Android pede a leitura e a alteração dos contatos como uma permissão só. O LifeWell lê apenas o contato que você escolhe (o nome e os números), guarda só o número escolhido e nunca adiciona, altera nem remove um contato. Sua lista de contatos nunca é enviada, pesquisada nem armazenada. Se você recusar, é só digitar o número. Veja [Privacidade e segurança](./concepts/privacy-and-security.md#permissions).

## Quem pode ver a foto do documento de identidade de outra pessoa?

Só administradores do LifeWell, para uma conferência, e cada abertura fica registrada. Você vê que a foto está guardada, o tamanho dela e a data, mas não a própria foto, e ela nunca é mostrada à pessoa, a nenhuma conexão nem em um link de compartilhamento. Ela fica com o LifeWell, criptografada, e não no seu Google Drive, até você removê-la, excluir a pessoa ou excluir sua conta. Veja [Pessoas](./domains/people.md#identity-card-pictures).

## Como mantenho no topo do menu as páginas que uso?

Toque na estrela da barra superior. A página passa a aparecer em **Favoritos**, no topo do menu. Cabem até 12, guardadas na sua conta, e remover uma pede confirmação. **Todas as páginas**, no rodapé do menu, lista cada página com uma estrela ao lado.

## Onde fica Sair da conta?

Abaixo do seu nome no menu do celular, no rodapé da barra lateral no computador, no seu perfil e no início de Configurações → Segurança.

## Quem pode ver o que eu registro?

Ninguém, a menos que você [tenha compartilhado](./domains/sharing.md). Um link pode levar um acompanhamento, seus medicamentos ou uma árvore, e nada mais: não existe opção para o diário, as memórias, as notas nem a localização. Quem tem uma conexão com você vê as partes para as quais você escolheu [um nível](./domains/sharing.md#a-level-for-a-connected-person), e nada além delas.

Um administrador também não pode ler seu registro: a lista de contas devolve só um conjunto fixo de colunas permitidas, e nenhuma delas é de saúde.

## Quem desenvolve o LifeWell?

A equipe LifeWell. Ela fala com clareza sobre o que o aplicativo não consegue fazer, e é disso que trata a maior parte desta página. Veja [Quem desenvolve o LifeWell](./about/the-developer.md).

## Algo não está certo

[`/contact`](https://lifewellapp.com/contact), no aplicativo, ou [`/support`](https://lifewellapp.com/support).
