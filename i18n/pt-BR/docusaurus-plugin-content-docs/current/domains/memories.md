---
title: "Memórias: fotos, legendas e um álbum de recortes"
description: "Fotos, um álbum de recortes e as legendas, datas e pessoas que permitem entendê-los depois, com os arquivos guardados no seu próprio Google Drive."
keywords: [memórias LifeWell, álbum de fotos, álbum de recortes, fotos no Google Drive, guardar memórias]
topics: [domains, memories]
sidebar_position: 3
sidebar_label: "Memórias"
---

# Memórias

Uma foto sem legenda e sem data é um arquivo. Esta área trata da parte que permite entendê-la depois.

## Fotos e memórias

`/photos` é a biblioteca: cada foto, vídeo e PDF que você adiciona, com sua própria legenda, data, lugar e pessoas. Uma memória reúne alguns deles em torno de um acontecimento, de um dia ou período e de um lugar.

`/memories/create` monta uma memória com o que você já tem: escolha as datas, e a página oferece tudo o que há na sua biblioteca daqueles dias. `/scrapbook` guarda as páginas do álbum de recortes, cada uma um arranjo feito a partir de uma memória. Nenhuma das duas é uma cópia, e excluir uma página nunca exclui uma foto.

## Onde os arquivos ficam de verdade

**No seu próprio Google Drive**, não nos nossos servidores.

O LifeWell pede uma permissão do Drive que alcança só os arquivos criados pelo próprio LifeWell. Ele não consegue ver o resto do seu Drive, e isso é uma propriedade da permissão, não uma promessa sobre o nosso comportamento.

Guardamos uma referência ao arquivo, não o arquivo em si. Na prática:

- Desconectar o Drive deixa intactas as legendas, as datas e as memórias, e torna as imagens inacessíveis.
- Excluir um arquivo no Drive remove a imagem. O LifeWell ainda sabe que ela existiu.
- A [exportação](../your-data/export.md) leva as referências e as legendas. Não leva os bytes das imagens, porque eles nunca foram nossos para entregar.

Todos os detalhes: [Onde seu registro fica](../your-data/where-it-lives.md).

## Memórias, páginas e pessoas \{#albums-tags-and-people}

- **Uma memória** reúne fotos. Cada foto pertence a no máximo uma memória.
- **Uma página do álbum de recortes** organiza as fotos. A mesma foto pode estar em quantas páginas você quiser, e uma página comporta até 200 itens.
- **Quem aparece** liga uma foto a uma pessoa em [Pessoas](./people.md). Você escolhe cada uma à mão, e nada no LifeWell reconhece rostos.

Essa última ligação tem uma consequência que vale conhecer antes de usá-la: excluir **Família e trabalho** também remove as marcações nas fotos, porque elas apontam para uma pessoa que não existe mais no registro. O aplicativo inclui essas linhas no número que mostra depois, em vez de deixá-las sumir em uma área que você não escolheu. Veja [Excluir uma área](../your-data/delete.md#delete-one-area).

## Memórias no mapa \{#maps-over-memories}

`/maps/memories` desenha as conexões entre uma memória, a data, o nome do lugar e os registros relacionados. Um lugar aqui é o nome que você digitou, não uma coordenada que o LifeWell deduziu da foto. A página lê as mesmas linhas; não existe uma segunda cópia geográfica.

Para ver como uma memória se liga às pessoas, à data e ao lugar dela, leia [Mapas e lugares](../features/maps.md).
