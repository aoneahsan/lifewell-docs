---
title: "Pessoas: família, amigos e trabalho"
description: "Onde o LifeWell começa: você, as pessoas que importam e o que você sabe delas. Árvores, conexões, lugares, mensagens, comunidade e diretórios."
keywords: [árvore genealógica LifeWell, árvore de trabalho, conexões, escolher um contato, foto do documento de identidade, comunidade, conversas, diretório de profissionais, doadores de sangue]
topics: [domains, people]
sidebar_position: 2
sidebar_label: "Pessoas"
---

# Pessoas

É aqui que o LifeWell começa. Você começa por você, adiciona as pessoas que importam, família de um lado e trabalho do outro, e guarda o que sabe sobre elas e os momentos que vocês compartilham.

## Pessoas

`/people` é o registro das pessoas da sua vida: quem elas são para você e os detalhes que, de outro modo, ficariam em quatro lugares. Adicionar alguém não avisa essa pessoa. Se você a convidar, ela recebe um e-mail dizendo que você a adicionou, sem nenhum dado do seu registro.

`/people/import` traz uma lista pronta, para você não precisar digitar tudo. Cole uma lista de nomes ou escolha uma exportação de contatos (.vcf) ou uma planilha salva como CSV. A página aceita até 200 nomes por vez, lê apenas os nomes e mostra todos antes de salvar qualquer coisa. O arquivo é lido no seu navegador e nunca é enviado.

### Escolher um número nos seus contatos \{#choosing-a-number-from-your-contacts}

No Android, um botão **Contatos** fica ao lado de cada campo de telefone. Toque nele, e o celular mostra seus contatos; você escolhe um, e o LifeWell lê apenas o nome e os números desse contato e guarda só o número que você escolher. O Android pede a leitura e a alteração dos contatos como uma permissão só, e só pede quando você toca em Contatos. O LifeWell nunca adiciona, altera nem remove um contato, e sua lista de contatos nunca é enviada, pesquisada nem armazenada. Se você recusar, é só digitar o número: todos os campos de telefone funcionam das duas formas.

### Fotos do documento de identidade \{#identity-card-pictures}

Em uma pessoa do seu próprio registro, você pode adicionar fotos da frente e do verso do documento de identidade dela, em JPEG, PNG ou WebP, com até 5 MB por lado. Um número sozinho pode ser digitado errado; é com a foto que se faz a conferência se uma correspondência for questionada.

- **Onde fica guardada.** No LifeWell, com criptografia, e não no seu Google Drive.
- **Quem pode abrir.** Só administradores do LifeWell, para uma verificação, e cada abertura entra no registro de auditoria, com quem abriu e quando. Você vê que a foto está guardada, o tamanho dela e a data em que a adicionou, mas não a própria foto.
- **Quem nunca a vê.** A pessoa a quem o documento pertence, qualquer pessoa conectada a você e quem abre um link de compartilhamento.
- **Como ela sai.** Remover a foto, excluir a pessoa ou excluir sua conta tira a foto do armazenamento ativo. Uma cópia anterior continua nos backups manuais criptografados até eles serem substituídos.

### E-mail necessário \{#email-needed}

O filtro **E-mail necessário**, na página Pessoas (`/people?filter=email-needed`), lista quem está no seu registro sem e-mail e que você ainda não marcou como sem e-mail. Quem você importa só pelo nome chega sem e-mail e, por isso, aparece aqui. Marque que a pessoa não tem e-mail, e ela sai da lista. Quando não falta ninguém, a página diz isso: *Todas as pessoas no registro têm e-mail ou você informou que não têm.* É para o e-mail que vai [um pedido de conexão](#when-somebody-invites-you).

## Árvores

- **`/people/family-tree`** — sua família, com cada pessoa na faixa que corresponde à relação dela com você.
- **`/people/work-tree`** — a mesma ideia para colegas e para quem responde a quem.

As duas são montadas a partir do mesmo cadastro de pessoas e relações, então quem está nas duas é um registro só, não dois.

Uma linha entre duas pessoas vem de uma resposta a um link de árvore que você decidiu guardar, ou de um aplicativo que você conectou. Ainda não existe uma tela para desenhar essas linhas à mão.

## Conexões e grupos \{#connections-and-groups}

- **`/people/connections`** — pessoas que também usam o LifeWell e aceitaram se conectar a você. No menu, fica em [Compartilhamento](./sharing.md), como *Compartilhar com alguém próximo*. Na página de cada pessoa, você escolhe [um nível para cada parte do seu registro](./sharing.md#a-level-for-a-connected-person).
- **`/people/family-groups`** — três grupos de pessoas: **Círculo próximo**, **Família** e **Círculo ampliado**. Cada um indica uma sugestão de nível na página da pessoa, e nada mais. Mudar alguém de grupo não compartilha nem deixa de compartilhar nada. Uma vaga do plano Family só pode ir para alguém conectado a você e incluído no seu grupo Família, e uma vaga também não compartilha nada; veja [Vagas do plano Family](../plans.md#family-seats).

Pedir uma conexão é um pedido só, feito na página da pessoa no seu registro ou em **Convidar alguém para se conectar**, em `/people/connections`, onde você pode acrescentar uma mensagem curta. Quem tem conta encontra o pedido no LifeWell, com a sua mensagem ao lado, e não recebe e-mail. Quem não tem recebe um e-mail: saem no máximo vinte por dia, e só um para o mesmo endereço em 30 dias. Se a pessoa está sem e-mail no registro, se o endereço é o seu, se vocês já têm uma conexão ou se você pediu vezes demais, o aplicativo diz qual é o caso, em vez de falhar em silêncio. [E-mail necessário](#email-needed) lista todas as pessoas do seu registro que ainda não têm endereço.

### Quando alguém convida você \{#when-somebody-invites-you}

Se alguém convidar você antes de você ter uma conta LifeWell, você recebe um e-mail com um link e com a mensagem da pessoa, se ela escreveu uma. Abra o link, crie sua conta e termine a configuração. O convite continua guardado: o pedido de conexão estará esperando quando você entrar.

| Quem | Aviso | O que diz | Ação |
|---|---|---|---|
| Você | *[nome da pessoa] quer se conectar com você* | O pedido de conexão está esperando sua resposta. | *Analisar pedido* |
| Quem convidou você, se a sua conta é nova | *[seu nome] entrou no LifeWell* | A pessoa que você convidou agora tem uma conta. | *Ver a página dela* |
| Quem convidou você, se você aceitar | *[seu nome] aceitou seu pedido* | Agora existe uma conexão entre vocês. | *O que a pessoa pode ver* |

Aceitar conecta as contas. Nada é compartilhado, em nenhum sentido, até que uma das pessoas escolha algo para compartilhar. Se você recusar, a outra pessoa só fica sabendo que o pedido foi encerrado e não pode pedir de novo por trinta dias.

Um convite sem resposta expira sozinho após 30 dias, e quem o enviou recebe um aviso três dias antes. Todo e-mail de convite traz um link que interrompe os convites para o seu endereço, com um clique e sem precisar de conta.

## Lugares

`/maps` guarda os lugares salvos e as páginas que ligam memórias, notas, pessoas e eventos aos nomes de lugares do seu registro. Ele não deduz coordenadas geográficas para esses registros.

`/people/location-tracking` é um recurso à parte, que fica desativado até você ativá-lo: o registro em segundo plano no aplicativo LifeWell para Android. Os pontos são guardados com precisão aproximada de 100 metros, por 90 dias, e ficam naquele dispositivo, a menos que você também ative uma cópia na sua conta. `/people/location-history` lista os pontos, `/people/journeys` os mostra como os dias em que você se deslocou, e um único botão exclui todo o histórico. Saiba mais em [Mapas e lugares](../features/maps.md#location-history).

:::note[Não há compartilhamento de localização entre contas]
Seu histórico de localização é seu. Um link pode levar um acompanhamento, seus medicamentos ou uma árvore, e nada mais. Um nível para uma pessoa conectada alcança [29 partes do seu registro](./sharing.md#a-level-for-a-connected-person), e a localização não é uma delas. Não se trata só de uma tela que não oferece a opção: no banco de dados, não existe lugar para registrar esse compartilhamento.
:::

## Mensagens

`/chats` são conversas a dois entre contas conectadas. Uma conversa com um [profissional](../features/professionals.md) usa o mesmo mecanismo, com outro tipo.

A exportação leva **as mensagens que você enviou**. As palavras da outra pessoa fazem parte do registro dela.

## Comunidade \{#community}

`/community` reúne grupos com publicações e respostas. Os grupos formam um catálogo comum, e não algo que você cria, e toda publicação segue o mesmo caminho de moderação. Entre nos que combinam com a sua vida agora. Você pode sair de qualquer um quando quiser; o que escreveu ali permanece até você excluir.

Você pode bloquear alguém: ao denunciar uma publicação, marque que também quer ocultar para você as publicações dessa pessoa. Para voltar atrás, use **Pessoas bloqueadas por você**, em **Configurações → Compartilhamento**. Quem você escolheu não ver é uma decisão sua e faz parte do seu registro, por isso está na exportação.

## Profissionais

`/professionals` é um diretório de profissionais que criaram a própria listagem. Um número de registro só aparece em uma listagem depois que o encontramos, no nome da pessoa, no cadastro público que ela indicou. Veja [Profissionais](../features/professionals.md).

## Doação de sangue

`/blood-donors` é um diretório público, e `/profile/blood-donor` é onde você se oferece para doar. Veja [Doação de sangue](../features/blood-donation.md).

## Compartilhamento

Tudo acima segue um só modelo de compartilhamento, que é uma área própria: [Compartilhamento](./sharing.md). Nada aqui fica visível para outra conta, a menos que você tenha permitido.
