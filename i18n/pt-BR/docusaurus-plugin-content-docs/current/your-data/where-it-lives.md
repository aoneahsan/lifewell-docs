---
title: Onde seu registro fica
description: Seu registro fica em um banco Postgres, as fotos no seu Google Drive, as gravações no nosso serviço e os registros rápidos à espera no seu dispositivo.
keywords: [LifeWell sem conexão, armazenamento no Google Drive, onde meus dados ficam, sincronização, postgres]
topics: [your-data, privacy, concepts]
sidebar_position: 3
---

# Onde seu registro fica

São quatro lugares, e cada um guarda coisas diferentes, de propósito.

| O quê | Onde | Quem pode ler |
|---|---|---|
| Tudo o que você digita | Em um banco de dados Postgres, hospedado pela Supabase na região Ásia-Pacífico (Singapura) | Você e as pessoas com quem você [compartilhou](../domains/sharing.md) |
| Fotos e arquivos | **No seu próprio Google Drive** | Você e uma pessoa conectada a quem você deu um nível para suas fotos |
| Gravações do Fale e registre, cópias programadas, fotos de documentos de identidade e o comprovante que você anexa para uma transferência | No nosso próprio serviço de armazenamento, de forma privada | Você, no caso de uma gravação ou cópia. Administradores do LifeWell, no caso de um documento ou comprovante, para conferi-lo |
| Preferências, sessão, rascunhos, registros rápidos à espera e [pontos de localização](../features/maps.md#location-history), a menos que você mantenha uma cópia na sua conta | No seu dispositivo | Você, nesse dispositivo |

Por quanto tempo o nosso próprio serviço de armazenamento guarda cada um deles:

- **Uma gravação do Fale e registre** fica até você excluí-la.
- **Uma cópia programada** do seu registro é excluída sete dias depois de criada.
- **As fotos do seu próprio documento de identidade** são excluídas depois que uma pessoa o confere: na hora, se ele for verificado, e 30 dias depois, se não for aceito.
- **A foto do documento de outra pessoa** fica até você remover a foto, essa pessoa ou a sua conta.
- **O comprovante de uma transferência** é excluído quando o plano é concedido ou recusado.

## Quando a conexão cai

Normalmente, o LifeWell grava seu registro no banco de dados dele. Quando a conexão cai, o aplicativo bloqueia a página atual até que uma solicitação de verdade funcione. Enquanto **Continuar registrando sem conexão** está ativado, em **Configurações → Preferências**, você pode escolher continuar registrando água, humor, passos, um dia do ciclo ou um episódio de uma condição. Essas alterações ficam neste dispositivo e são enviadas depois que a conexão volta. Mais em [Uso sem conexão e sincronização](../concepts/offline-and-sync.md).

O que isso significa na prática:

- Um registro rápido na fila só aparece em outro dispositivo depois que o servidor o aceita.
- Outras alterações no registro e as leituras do servidor precisam de conexão.
- O service worker não guarda páginas em cache, então uma aba fechada não consegue reabrir o LifeWell sem conexão. O aplicativo Android abre e mostra a mesma mensagem.

## As fotos estão no seu Drive, não no nosso

O LifeWell pede ao Google uma permissão que alcança **só os arquivos criados pelo próprio LifeWell**. Ele não consegue listar, ler nem mexer no resto do seu Drive, e isso é uma propriedade da permissão, não uma promessa sobre o nosso comportamento.

Guardamos uma referência ao arquivo, não o arquivo em si.

| Se você… | Então… |
|---|---|
| Desconecta o Drive | As legendas, as datas e as memórias ficam. As imagens ficam inacessíveis até você conectá-lo de novo |
| Exclui um arquivo no Drive | A imagem deixa de existir. O LifeWell ainda sabe que havia uma |
| Exporta seu registro | Você recebe as referências e as legendas, nunca os bytes das imagens |
| Exclui sua conta LifeWell | As referências saem. Os arquivos ficam no seu Drive, para você excluí-los lá |

Em troca, uma foto depende de uma Conta do Google que você controla, e não de um armazenamento que nós controlamos. Era para esse lado que a troca deveria pender.

## O banco de dados e o que impede outra conta de ler a sua

Todas as tabelas têm a segurança em nível de linha ativada, e toda leitura que o aplicativo faz é executada **em seu nome**. Não há chave de serviço no navegador.

As regras são escritas de modo que uma consulta precise provar, pelos próprios filtros, de quem são os dados. Isso importa porque a segurança em nível de linha do Postgres *filtra* uma lista, em vez de recusá-la: uma consulta sem o filtro de proprietário devolve menos linhas, e não um erro, o que parece certo em uma revisão e não está.

As regras são testadas com linhas que existem, porque uma consulta que devolve zero linhas atende a qualquer regra sem provar nada.

## Backups

Este banco de dados não tem recuperação para um momento específico, e dizer o contrário seria a mentira fácil. Os backups são feitos à mão, verificados ao serem restaurados em um banco descartável, com comparação das contagens, e guardados fora do provedor que hospeda a cópia ativa.

**Seu próprio backup é a [exportação](./export.md)**, e ela está em todos os planos, inclusive no Free, exatamente por isso. Um produto que guarda a sua vida e cobra para entregar uma cópia dela é um produto com um refém.

## O que mais sai do seu dispositivo

As fotos vão para onde a sua própria Conta do Google as guarda. O que você envia a um recurso de IA vai para o provedor que o LifeWell usa, e [os três lugares que fazem isso](../concepts/privacy-and-security.md#what-goes-to-an-ai) estão listados com o que cada um envia. As estatísticas de uso e os relatórios de erro vão para os serviços indicados em [Serviços de terceiros](../reference/integrations.md), e nenhum dos dois leva o conteúdo do seu registro: um relatório de erro indica a tela e a falha, não o que você escreveu nela.

Nada do seu registro é vendido, e não há rede de publicidade no produto.
