---
title: Comunidade e conversas
description: Grupos com publicações e respostas, mensagens entre contas conectadas, bloqueio e uma moderação que nunca diz a quem publicou quem fez a denúncia.
keywords: [comunidade LifeWell, fórum de saúde, grupos da comunidade, mensagens, bloqueio, moderação]
topics: [features, people]
sidebar_position: 4
---

# Comunidade e conversas

## Comunidade \{#community}

`/community` é um conjunto de grupos, cada um com publicações e respostas: Sono, Mães e pais de bebês, Vivendo com diabetes, Cuidando do pai ou da mãe, e Jejum e medicamentos. Os grupos são um catálogo comum, não algo que você cria: a lista é a mesma para todas as contas. Em **Todos os grupos** você entra neles e sai deles, e o que você escreveu em um grupo permanece quando você sai.

Uma publicação é aberta a todos os outros membros do LifeWell: qualquer pessoa com uma conta pode entrar em um grupo e lê-la. Nada do seu próprio registro é anexado a ela automaticamente: publicar em um grupo sobre sono não divulga seu registro de sono.

- **Publicar sem mostrar meu nome** exibe *Sem nome* no lugar do seu nome. Moderadores ainda conseguem ver que a publicação é sua.
- **Um rascunho** fica no seu dispositivo até você publicar.
- **A busca** procura apenas nos grupos de que você participa.
- **Excluir** aparece na sua própria publicação e nas suas próprias respostas. É definitivo, e as respostas abaixo dela vão junto. Uma publicação não pode ser alterada, porque as pessoas responderam ao que está escrito ali.

As respostas vêm de outras pessoas que vivem a mesma coisa, não de profissionais de saúde, e nada disso é aconselhamento médico. Se você está em crise, entre em contato com o serviço de emergência local, e não com um fórum.

## Conversas \{#chats}

`/chats` é a troca de mensagens entre duas contas conectadas; não há conversas em grupo. `/chats/new` começa uma conversa com alguém que está nas suas pessoas e [tem uma conexão com você](../domains/people.md#connections-and-groups); se vocês já têm uma conversa, a página abre essa mesma. Cada conversa tem um endereço próprio, que você pode salvar nos favoritos do navegador. Ela abre na mensagem mais recente, e as anteriores são carregadas quando você rola para cima.

Uma [consulta com um profissional](./professionals.md) usa o mesmo mecanismo, com outro tipo de conversa: o pedido e a resposta ficam no topo, e o resto funciona como em qualquer outra conversa.

Uma mensagem que você enviou mostra *Enviada*, e *Lida* depois que a outra pessoa a viu; abaixo da mais recente que ela leu, aparece quando. As **Confirmações de leitura**, em *Sobre esta conversa*, começam ativadas e valem para os dois lados: quando uma das duas pessoas as desativa, nenhuma sabe quando a outra leu uma mensagem, e a conversa diz quem desativou. Ela nunca diz *Entregue*, porque nenhum celular informa isso ao LifeWell.

**Excluir mensagens**, abaixo da conversa, tira do seu lado as que você marcar. A outra pessoa mantém a cópia dela. **Sair desta conversa**, em *Sobre esta conversa*, remove tudo do seu lado e impede novas mensagens, e a outra pessoa mantém a cópia de tudo o que já foi enviado. As mensagens não têm criptografia de ponta a ponta; use os controles sabendo desse limite.

### Compartilhar um compromisso em uma conversa \{#sharing-an-appointment-in-a-chat}

Toda conversa tem um botão, **Compartilhar algo do meu registro**. Ele abre uma lista dos seus próximos compromissos, cada um com **Compartilhar**:

- **Ele envia um link, não uma cópia.** A outra pessoa vê o título e o horário do compromisso, e nada mais do seu registro.
- **Sua mensagem vai junto.** O que estiver na caixa de mensagem é enviado ao lado do link.
- **Excluir o compromisso encerra o link.** O cartão deixa então de mostrá-lo.

O cartão diz *“Um link para o compromisso, não uma cópia do seu registro”* para você, e *“Um link para o compromisso dessa pessoa, não uma cópia do registro dela”* para quem o recebe. Se não houver próximos compromissos, a lista diz isso e oferece *Adicionar um no calendário*.

Uma conversa não leva arquivos, por isso não há ícone de clipe. O topo da conversa traz o nome da pessoa e o que cada um de vocês pode ver, e nunca supõe os pronomes de ninguém.

## Bloqueio

Você bloqueia alguém ao denunciar uma publicação dessa pessoa: marque **Também ocultar para mim as publicações desta pessoa**. As publicações, as respostas e as mensagens dela deixam de chegar a você na hora, seja qual for a decisão do moderador. O bloqueio é aplicado no servidor, e não por uma tela que se recusa a mostrá-las. Uma publicação feita sem mostrar o nome não tem ninguém a ocultar.

**Pessoas bloqueadas por você**, em **Configurações → Compartilhamento**, mostra a lista com o dia de cada bloqueio, e **Desbloquear** encerra um deles. A pessoa não é avisada nem de uma coisa nem da outra.

Quem você escolheu não ver é uma decisão sua e faz parte do seu registro. Está na [exportação](../reference/export-format.md) como **Pessoas bloqueadas por você**, uma das poucas coisas desse arquivo de que alguém pode de fato querer uma cópia se um dia sair.

## Denúncias

Qualquer publicação ou resposta pode ser denunciada, por um de seis motivos. *Alguém corre risco neste momento* é lida primeiro, em até uma hora; escolha essa opção se estiver em dúvida.

:::note[Uma denúncia só pode ser enviada, nunca lida de volta, nem por quem a fez]
Nenhum membro pode reler uma denúncia, nem quem publicou, nem quem a enviou. A pessoa que escreveu a publicação denunciada nunca fica sabendo quem a denunciou, e a denúncia fica fora da exportação, de propósito, pelo mesmo motivo: uma fila de moderação que vaza por um download de dados é o mesmo vazamento com uma etapa a mais.
:::

Um moderador pode ler a fila; só um administrador pode decidir uma denúncia. São duas permissões diferentes, de propósito: criar uma função e dar a ela, na mesma mudança, o poder de ocultar publicações é como uma função que ninguém revisou acaba decidindo o que outras pessoas podem dizer.

Uma denúncia aceita oculta a publicação. Uma decisão sempre traz um motivo por escrito, porque uma decisão que ninguém consegue explicar é uma decisão que ninguém ousa desfazer. Os dois lados ficam sabendo pelas notificações: quem denunciou, que um moderador concordou, ou que a publicação fica no ar e por quê; quem escreveu o que foi ocultado, as palavras que o administrador escreveu para essa pessoa. Nenhum dos dois fica sabendo quem é o outro.

## O que está na exportação

As publicações e as respostas na comunidade, os grupos em que você entrou, as pessoas que você bloqueou, suas conversas com suas próprias configurações em cada uma e as mensagens que **você** enviou.

As palavras da outra pessoa pertencem ao registro dela e não estão no seu arquivo.
