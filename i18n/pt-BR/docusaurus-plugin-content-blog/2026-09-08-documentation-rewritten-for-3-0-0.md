---
slug: documentation-rewritten-for-3-0-0
title: A documentação estava errada, então foi reescrita
authors:
  - name: "Equipe LifeWell"
    title: "As pessoas que desenvolvem e mantêm o LifeWell"
    url: https://lifewellapp.com
    image_url: /img/icon-robin.svg
topics: [announcement, lifewell, docs, release]
description: "O LifeWell 3.0.0 foi refeito em um novo backend. A documentação antiga descrevia um produto que já não existe, e cada página foi reescrita pelo código."
---

A versão anterior deste site descrevia um aplicativo iOS que tinha sido removido, uma extensão de navegador que nunca foi publicada, um banco de dados que o aplicativo não usa mais e um conjunto de ferramentas de estatísticas quase oposto ao real.

Nada disso foi escrito de má-fé. Foi escrito, depois o produto mudou, e ninguém voltou ao texto.

{/* truncate */}

## O que estava errado

Três afirmações merecem ser citadas, porque alguém leu cada uma delas e acreditou.

**`/feed` era descrito como um feed social.** É o feed público das publicações recentes do blog, em uma página para ler. Não há feed social no LifeWell, e nunca houve.

**O Firebase Analytics era descrito como proibido e substituído.** O Google Analytics 4 *é* a propriedade de estatísticas do Firebase (uma propriedade só, com duas maneiras de falar com ela) e funciona ao lado do Amplitude, do Clarity e do Sentry, não no lugar deles. Quem queria saber o que o aplicativo informa tinha lido o contrário da verdade.

**As atualizações remotas eram descritas como “ainda não integradas”.** Isso era exato na reconstrução da versão 3.0.0. Hoje o LifeWell integra pacotes assinados do Native Update em instalações Android compatíveis. A [página do Android](/platforms/android#over-the-air-updates) descreve o que o aplicativo verifica e o que ainda exige uma compilação nativa.

Além dessas, sessenta e cinco páginas descreviam um modelo de dados em documentos que a reconstrução trocou pelo Postgres, trinta e cinco mencionavam uma plataforma iOS removida em 16/07/2026, e uma seção inteira explicava como instalar e usar uma extensão que ninguém podia instalar.

## O que foi feito

Todas as páginas foram excluídas. As novas foram escritas a partir do código-fonte: o formato da exportação, do registro de tabelas que o próprio exportador lê; os limites dos planos, do registro de planos; a versão mínima do Android, do arquivo de compilação; e o que o administrador pode fazer, da superfície administrativa derivada do código.

Quando algo está pela metade, a página diz qual metade. Os casos estão reunidos em um só lugar, em [O que não existe ou não está ativado](/about/changelog#not-built-yet).

O número que podia ser conferido foi conferido. A documentação antiga dizia que a versão mínima do Android era a 7.0; a compilação diz 28, que é o Android 9.

## A regra que este site segue agora

**Uma página só pode descrever o que o produto realmente faz.**

Não o que está para fazer, não o que o roteiro diz, nem o que soaria melhor. Se algo não existe, a página diz que não existe, em vez de *em breve*. Se um controle faz menos do que parece, a página diz isso ao lado do controle, e não três seções adiante.

É uma regra mais difícil de cumprir do que parece, porque o erro não é mentir: é escrever algo verdadeiro e depois não voltar. Por isso, as páginas que fazem uma afirmação sobre o comportamento do produto agora dizem onde esse comportamento está, e a página do formato da exportação é escrita a partir do mesmo registro que a exportação lê.

## Para onde foram os endereços antigos

Tudo o que estava em `/docs/**` agora redireciona. A documentação passou para a raiz do site, e é isso que faz `/reference/export-format`, o endereço que o próprio aplicativo abre na tela de exportação, funcionar.

Uma página cujo assunto não existe mais redireciona para a página que diz a verdade sobre ele. Os tutoriais da extensão levam a [Extensão de navegador](/platforms/browser-extension), que diz que ela nunca foi publicada. As páginas do iOS levam a [iOS](/platforms/ios), que traz a data em que ele foi removido e a condição para que volte.
