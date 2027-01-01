---
title: "Exportar uma cópia do seu registro no LifeWell"
description: "Exporte um intervalo do seu registro no LifeWell em JSON ou em um zip de CSV, ou crie um resumo em PDF. Cada tabela vai até 5.000 linhas por arquivo."
keywords: [exportar LifeWell, exportar dados de saúde, baixar meus dados, exportação JSON CSV PDF]
topics: [your-data, export]
sidebar_position: 1
sidebar_label: "Exportar uma cópia"
---

# Exportar uma cópia

Abra `/health/export` ou escolha **Exportar uma cópia** perto do fim do menu.

Um registro que você não consegue ler de volta não é um registro. Esta é a página que garante isso. Você pode fazer uma cópia sempre que quiser, em qualquer plano e quantas vezes quiser.

## Os três formatos

| Formato | Arquivo | Alcance | Melhor para |
|---|---|---|---|
| **JSON** | `lifewell-export-<date>.json` | Intervalo de datas escolhido; 5.000 linhas por tabela | O maior nível de detalhe e outro programa |
| **CSV** | `lifewell-export-<date>.zip` | Intervalo de datas escolhido; 5.000 linhas por tabela | Uma planilha |
| **PDF** | `lifewell-export-<date>.pdf` | Um resumo legível, não tudo | Uma consulta |

O PDF deixa coisas de fora de propósito, entre elas o seu diário. JSON e CSV deixam de fora as linhas com data anterior ou posterior ao intervalo que você escolheu, as linhas além do limite de uma tabela e os próprios arquivos de foto e vídeo. A descrição tabela por tabela está em [O formato do arquivo exportado](../reference/export-format.md).

## O arquivo é criado no seu dispositivo \{#an-immediate-file-is-built-on-your-device}

**Baixar seu registro** lê seu registro na página que está aberta e cria o arquivo ali. Nenhuma cópia desse arquivo fica do nosso lado.

Fique na página durante o processo: sair cancela a operação. Uma cópia programada é feita de outra forma, descrita abaixo.

## Escolher o intervalo de datas

Tudo, este ano, os últimos 12 meses ou entre duas datas que você escolhe.

Algumas linhas pertencem a um dia, e outras são o que dá sentido a elas.

- **Linhas com data** (uma medição, uma refeição, uma dose, um evento do calendário) respeitam o intervalo que você escolhe.
- **Linhas permanentes** (um medicamento, uma condição, uma refeição guardada, a meta de um acompanhamento) sempre entram, mesmo quando foram criadas antes do intervalo.

Sem as linhas permanentes, a exportação teria doses sem nenhum medicamento ligado a elas, e isso pareceria perda de dados.

## O limite de linhas

Cada tabela exporta no máximo **5.000 linhas**. Se uma tabela atinge esse limite, o arquivo JSON diz qual foi no próprio cabeçalho, para que ninguém descubra um ano depois que falta uma parte. No arquivo CSV, uma tabela com 5.000 linhas é uma que atingiu o limite. Para um registro muito longo, exporte um ano por vez.

## Exportações programadas \{#scheduled-exports}

No Pro e no Family, **Enviar uma cópia para o meu e-mail toda semana** faz uma sem você. Você escolhe com que frequência: todo domingo à noite, toda quarta-feira à noite, no primeiro dia do mês ou a cada três meses. Ela é sempre em JSON e sempre traz tudo, qualquer que tenha sido o último intervalo que você escolheu na página.

O LifeWell cria esse arquivo do lado dele, guarda-o por sete dias e envia a você um link por e-mail. O link abre o LifeWell, e não o arquivo, e só você, com acesso a esta conta, pode baixar a cópia ali. Se precisar de uma cópia hoje, use a própria página.

**Exportações anteriores**, na mesma página, tem uma linha para cada cópia: o formato, o dia e quantos registros ela tinha. Enquanto o arquivo de uma cópia programada ainda existe, **Salvar novamente** o baixa; em qualquer outra linha, **Fazer novamente** cria um arquivo novo com as mesmas opções. **Linhas a guardar** define de quantas cópias programadas a lista se lembra.

## Tarefas em andamento \{#jobs}

`/jobs`, ao lado de *Exportar uma cópia* perto do fim do menu, lista suas exportações e as gravações que o Fale e registre está lendo, cada uma com uma ação: *Abrir* ou *Tentar novamente*. Uma gravação mostra **Em andamento** até ser lida e depois **Pronta** ou **Não concluída**. Uma exportação aparece quando o arquivo dela está criado.

Quando uma exportação fica pronta, chega uma notificação, e **Abrir**, nela, leva à página de exportação. Se uma cópia programada falha, nenhuma notificação é enviada; Tarefas em andamento a mostra como *Não concluída*. Quando uma exportação que você faz na página falha, você vê isso na hora, e o arquivo parcial é descartado.

## Excluir em vez de exportar

Em **Configurações → Seus dados**, exportar e excluir ficam na mesma tela, nessa ordem, de propósito. Veja [Excluir seu registro](./delete.md).
