---
title: "As sete áreas de um registro do LifeWell"
description: "Sete áreas com você no centro: primeiro pessoas, depois memórias, dia a dia, compartilhamento, saúde, mente e fases da vida. Seis podem ser desativadas."
keywords: [áreas do LifeWell, áreas da vida, desativar uma área, navegação LifeWell, compartilhamento LifeWell]
topics: [concepts, domains]
sidebar_position: 1
sidebar_label: "As sete áreas"
---

# As sete áreas

Seis aplicativos conheciam, cada um, um pedaço de você. Nenhum conhecia você.

O LifeWell tem sete áreas, com **Você** no centro. Você é a conta (seu perfil, seu plano, suas configurações) e não é uma das sete, porque não é algo que se possa desativar.

As pessoas vêm primeiro: você adiciona quem importa, guarda o que sabe sobre essas pessoas e os momentos que vocês compartilham. Memórias, dia a dia e compartilhamento ficam junto delas. Saúde, mente e fases da vida estão ao redor, para ajudar sua vida a ir bem. Saúde é uma dessas áreas. Não é o centro do aplicativo.

| Área | Grupo do menu | O que guarda |
|---|---|---|
| [Pessoas](./people.md) | Família e trabalho | Pessoas, árvores, lugares, mensagens, comunidade, profissionais, doadores de sangue |
| [Memórias](./memories.md) | Memórias | Fotos e memórias, notas |
| [Dia a dia](./everyday.md) | Dia a dia | Calendário, compromissos |
| [Compartilhamento](./sharing.md) | Compartilhamento | O que você permitiu que outras pessoas lessem: links, partes compartilhadas com alguém próximo, as respostas que voltam |
| [Saúde](./health.md) | Saúde | Acompanhamentos, medicamentos, alimentação e refeições, exercícios, condições de saúde |
| [Mente](./mind.md) | Mente | Diário, respiração e sono, bem-estar no trabalho |
| [Fases da vida](./stages.md) | Fases da vida | Ciclo, bebê e crescimento |

## Por que os endereços não correspondem às áreas \{#why-the-addresses-do-not-match-the-areas}

`/health/mood-journal` está na área **Mente**. `/health/menopause` está em **Fases da vida**. `/people/share-links` está em **Compartilhamento**. O prefixo erra a área, e continua errado de propósito.

Esses endereços foram indexados pelos buscadores na versão 2.x, e um endereço indexado é uma promessa a quem criou um link para ele. A reconstrução muda o código, não os endereços. A lista completa está em [Endereços que não mudam](../reference/addresses.md).

Uma área é uma ideia do produto. Um prefixo é um fato histórico. Nunca leia um como se fosse o outro.

## Desativar uma área \{#switching-an-area-off}

`/settings?tab=domains` tem seis botões, um para cada área que pode ser desativada. Compartilhamento também aparece ali, em uma linha sem botão: o que você permitiu que outras pessoas lessem precisa continuar visível para você. Veja [Compartilhamento](./sharing.md#why-it-has-no-switch).

**Desativada quer dizer fora do caminho, e as três partes disso são verdadeiras:**

- o menu deixa de listar a área;
- tudo o que você registrou é mantido: nada é excluído, nem agora nem depois;
- as páginas dela continuam abrindo por links diretos, com uma linha no topo dizendo por que não estão no menu.

Desativar uma área não interrompe um lembrete que você já definiu nem tira nada de uma exportação.

Não existe Salvar nesse painel. Um botão que dependesse disso mentiria sobre o que fez. Por isso, cada mudança é gravada na hora, e a própria posição do botão é a confirmação. Se a gravação falhar, ele volta à posição anterior e diz isso.

## Ocultar uma área não é excluí-la

São duas coisas diferentes, separadas de propósito:

| | Onde | O que acontece |
|---|---|---|
| Desativar uma área | `/settings` → Áreas | O menu deixa de listá-la. Todas as linhas permanecem |
| [Excluir uma área](../your-data/delete.md#delete-one-area) | `/settings` → Seus dados | Todas as linhas dela são excluídas em uma única transação, e o aplicativo diz quantas foram |

Quem quisesse a primeira e recebesse a segunda não teria como voltar atrás. É por isso que a segunda pede que você digite as palavras.

## O que decide quais telas aparecem

Duas respostas:

1. **Quais áreas você deixou ativadas** — os seis botões acima.
2. **Quem você é** — um campo do perfil que decide se seis telas de fases da vida aparecem no menu. Veja [O primeiro acesso](../getting-started/first-run.md#the-one-answer-that-changes-what-you-see).

Quem se encontra nas duas situações lê a mesma frase nos dois lugares, e isso é de propósito.

Uma preferência faz o mesmo com uma só página: desative **Mostrar conquistas** em Configurações → Preferências, e *Conquistas* sai do menu. Enquanto ela estiver desativada, suas notificações também não anunciam nenhuma conquista.
