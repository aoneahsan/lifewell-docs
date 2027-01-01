---
title: Privacidade e segurança
description: "O que sai do seu dispositivo e o que não sai: acesso pelo Google sem senha, regras por linha no banco de dados e as afirmações que o LifeWell não faz."
keywords: [privacidade LifeWell, privacidade de dados de saúde, segurança em nível de linha, filtro de estatísticas, segurança dos dados, permissão de contatos, vagas do plano Family]
topics: [concepts, privacy]
sidebar_position: 3
---

# Privacidade e segurança

A versão honesta, inclusive as partes que uma página de divulgação deixaria de fora por serem menos favoráveis.

## Acesso à conta

Só pelo Google. Não há campo de senha, então **nunca vemos nem guardamos uma senha**: não existe uma para guardar.

A sessão fica no armazenamento do navegador, na web, e no cofre de chaves do sistema, no Android. Sair da conta não muda nada além daquele dispositivo. **Configurações → Segurança** tem **Sair de todos os outros dispositivos**. Um dispositivo de que você sai por ali perde o acesso em até uma hora, assim que a sessão atual termina.

Outras duas coisas ficam desativadas até você ativá-las em **Configurações → Segurança**:

- **[O acesso em duas etapas](../developers/two-step-sign-in.md)** pede, depois do Google, um código de seis dígitos de um aplicativo no seu celular. Assim, alguém que consiga entrar na sua Conta do Google ainda não pode abrir seu registro.
- **O bloqueio do aplicativo** pede um código de quatro a seis dígitos cada vez que o LifeWell abre naquele dispositivo. O código fica guardado nesse dispositivo e nunca é enviado para nós. Ele não impede alguém que também consiga entrar na sua Conta do Google ali.

## O que impede outra conta de ler seu registro

Todas as tabelas têm a segurança em nível de linha ativada, e toda leitura que o aplicativo faz é executada **em seu nome**. Não há chave administrativa no navegador.

Por baixo disso, três coisas merecem ser ditas, porque é em cada uma delas que isso costuma dar errado:

- **Uma lista é filtrada, não recusada.** A segurança em nível de linha do Postgres devolve menos linhas, e não um erro; por isso, uma consulta sem o filtro de proprietário parece um recurso que funciona. Toda leitura de lista filtra pela coluna que a regra lê.
- **As regras são comprovadas com linhas de teste.** Uma consulta que devolve zero linhas atende a qualquer regra sem provar nada, então elas são testadas com linhas que existem, por uma conta que não é de administrador.
- **Toda lista tem um limite.** A leitura de uma lista devolve vinte linhas por padrão e cinquenta no máximo, e quem garante isso é o banco de dados.

## O que coletamos sobre como você usa o aplicativo

Quatro serviços, e cada um deles fica desativado quando a chave dele não está presente:

| Serviço | Para quê |
|---|---|
| Google Analytics 4 | Quais páginas são usadas |
| Amplitude | Quais ações são feitas |
| Microsoft Clarity | Reprodução de sessões em algumas páginas públicas enquanto você está fora da conta, para ver onde uma interface falha |
| Sentry | Erros |

**Nenhum deles leva o conteúdo do seu registro.** Quem garante isso é uma lista do que é permitido, e não um combinado: uma propriedade de estatística só passa se o catálogo a declarar para aquele evento *e* se o valor passar por uma verificação de tipo. Um texto precisa ser um termo curto de um conjunto definido, então uma frase, um endereço de e-mail ou o corpo de uma nota não passam. Um número precisa ser um inteiro pequeno e não negativo, então uma medição não passa como contagem.

Os filtros são testados com identificadores de verdade, e o teste falha se algum deles passar. Um filtro verificado só pela leitura do código é um filtro que deixa de funcionar em silêncio.

O Microsoft Clarity não é carregado no registro da sua conta e não recebe nenhum identificador de conta LifeWell. Os outros três levam um identificador aleatório do dispositivo e, quando você está na sua conta, o identificador dela. Portanto, eles não são anônimos, e esta página não vai chamá-los de anônimos.

A [Política de Privacidade](https://lifewellapp.com/privacy) cita todos os serviços que podem lidar com algo seu e o que cada um consegue ver.

## O que vai para uma IA \{#what-goes-to-an-ai}

O LifeWell usa IA em três lugares e em nenhum outro:

- **Alimentação.** Quando nenhuma das duas tabelas de alimentos reconhece o que você escreveu, são enviadas as palavras que você digitou para aquele item, e nada mais. **Configurações → IA** tem um botão para isso.
- **Uma nota sobre suas medições de pressão arterial ou peso.** Ela nunca é gerada sozinha. Quando você toca no botão, as medições dos últimos 30 dias daquela página são enviadas, cada uma com o valor e há quantos dias foi feita, sem data nem horário.
- **Fale e registre.** Depois que você toca em Enviar, um servidor transcreve a gravação, e as transcrições vão para o provedor de IA junto com os nomes dos seus medicamentos, condições e bebês atuais, para que ele saiba de qual você está falando. Ele propõe os registros, e você lê cada um antes que algo seja salvo. Enquanto você fala, o serviço de voz do seu próprio navegador pode processar sua voz nos servidores do provedor dele.

O que você digita no diário e sobre seus sintomas nunca vai para uma IA; só vai o que você decide dizer no Fale e registre.

O LifeWell se reserva o direito de usar o conteúdo de contas Free para melhorar e treinar os recursos que cria. O conteúdo de um plano pago não é usado dessa forma sem seu consentimento explícito. É um direito reservado, não algo que acontece hoje, e avisaremos você antes de começar. Os [Termos de Uso](https://lifewellapp.com/terms) dizem o mesmo.

## Permissões \{#permissions}

[`/permissions`](https://lifewellapp.com/permissions) lista todas as permissões que o aplicativo declara e para que serve cada uma. A lista é curta e é conferida com o manifesto Android final, não com as intenções: plugins acrescentam permissões, e é com um manifesto que ninguém confere que um aplicativo acaba pedindo algo que ninguém escolheu.

Nada pede acesso a SMS ou ao histórico de chamadas, e uma foto que já existe chega pelo seletor de fotos do Android, então não há pedido de acesso à sua biblioteca de fotos. A tabela completa está em [Android](../platforms/android.md#permissions).

### Contatos

Pedida só quando você toca em **Contatos** ao lado de um número de telefone. O Android pede a leitura e a alteração de contatos como uma única permissão, então as duas são declaradas; o LifeWell só lê o contato que você escolhe, o nome e os números, e guarda apenas o número que você seleciona. Ele nunca acrescenta, altera ou remove um contato, e sua lista de contatos nunca é enviada, pesquisada ou armazenada. Se você recusar, basta digitar o número.

### Localização \{#location}

Pedida em dois lugares, sempre aproximada. Na página de profissionais, sua posição é lida quando você toca em *Usar minha localização*, para ordenar por distância, e nunca é armazenada. O registro de localização no aplicativo Android é à parte e fica desativado até você ativá-lo: o Android pede primeiro a localização aproximada e depois a permissão para continuar registrando com o LifeWell fechado. Veja [Mapas e lugares](../features/maps.md#location-history).

## Seu próprio documento de identidade \{#your-own-identity-card}

Adicionar um é escolha sua, e nada no LifeWell depende disso. As duas fotos ficam com o LifeWell, e não no seu Google Drive, porque o administrador que as confere precisa conseguir abri-las, e cada abertura é registrada. Depois que uma pessoa confere o documento, as duas fotos são excluídas: na hora, se ele for verificado, e 30 dias depois, se não for aceito, para dar tempo de você enviar outras. Um backup manual criptografado anterior pode manter uma cópia até ser substituído. O número fica até você remover o documento em **Configurações → Conta** ou excluir sua conta.

## Uma foto do documento de identidade de outra pessoa

As fotos da frente e do verso que você adiciona a uma pessoa do seu próprio registro ficam com o LifeWell, com criptografia, e não no seu Google Drive, pelo mesmo motivo. Só administradores do LifeWell podem abri-las, e cada abertura é registrada. Você vê que a foto está guardada, o tamanho e a data dela, mas não a imagem; a pessoa a quem o documento pertence, suas conexões e os links de compartilhamento nunca a veem. Remover a foto, excluir essa pessoa ou excluir sua conta a tira do armazenamento ativo; backups manuais criptografados mantêm a cópia anterior até serem substituídos. Detalhes: [Pessoas](../domains/people.md#identity-card-pictures) e [Exclusão](../your-data/delete.md).

## As vagas do plano Family não compartilham nada

Uma vaga no plano Family de alguém muda em que plano você está, e mais nada. Quem paga não pode ver seu registro, suas entradas, suas pessoas nem seus arquivos, e você também não pode ver os dessa pessoa; ela vê apenas que você ocupa uma vaga e a data em que a aceitou. Veja [Vagas do plano Family](../plans.md#family-seats).

## O que o LifeWell não afirma

- **Não há criptografia de ponta a ponta.** Seu registro é criptografado em trânsito e em repouso pelo provedor do banco de dados, e esse banco consegue lê-lo. Afirmar o contrário seria falso.
- **Não é um dispositivo médico**, e nada nele é um diagnóstico.
- **Não há rede de publicidade.** Nada sobre você é vendido, e não há código de anúncios de terceiros no produto.
- **Não há recuperação para um momento específico.** Os backups são feitos à mão e verificados pela restauração. Sua própria cópia é a [exportação](../your-data/export.md), e é por isso que ela está em todos os planos.

## Levar seu registro ou acabar com ele

[Exportar uma cópia](../your-data/export.md) · [Excluir seu registro](../your-data/delete.md) · [Onde seu registro fica](../your-data/where-it-lives.md).

As páginas legais são [`/privacy`](https://lifewellapp.com/privacy) e [`/terms`](https://lifewellapp.com/terms). Foram escritas para serem lidas, não para serem suportadas.
