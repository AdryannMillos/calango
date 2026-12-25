# Calango

![O calango de chapéu de couro, armadura de caixa de fósforo e palito na mão](docs/capa.jpg)

Jogo 2D de exploração e luta com um calango nordestino. A armadura dele é uma caixa de fósforo e a arma é um palito. Quando perde, ele não morre: foge e deixa a cauda para trás com o dinheiro. Dá para voltar e pegar, mas, se perder de novo antes disso, já era.

**[Jogar no navegador](https://adryannmillos.github.io/calango/)**, no computador ou no celular, com teclado, toque ou controle de videogame.

Faz sete anos que não chove. A água sumiu no dia em que todo mundo foi embora, e quem fugiu largou a cauda. O calango é o único que volta para buscar a dele.

Ainda é um protótipo. São nove regiões e 98 lugares, com 36 bichos, 16 chefes, música própria em cada região e em cada chefe, uma abertura em cordel e dois finais.

| Região | Lugares | Chefes | O que se ganha por lá |
| --- | --- | --- | --- |
| Vila de Barro | 13 | La Ursa, Boi de Barro | faísca e o chifre que quebra parede rachada |
| Serra do Lajedo | 12 | Zé Bolão, Carcará-Rei | garras para escalar e penas para um segundo pulo |
| Gruta do Chocalho | 10 | Caranguejeira, Dona Cascavel | guizo que faz a cura levar metade do tempo |
| Furna das Pinturas | 9 | Onça-Pintada | pisada de brasa, que fura assoalho podre |
| Caatinga Branca | 12 | Cabriola, Bibiana | cabaça para nadar, labareda e a riscada longa (segurar e soltar o golpe) |
| Açude do Coronel | 11 | Coronel Teiú, Boitatá | a primeira carranca |
| Engenho Mal-Assombrado | 11 | Rasga-Mortalha, Mestre Mamulengo | carreira que atravessa assombração e outra carranca |
| Brejo da Fulozinha | 11 | Comadre Fulozinha | a carranca que falta |
| Olho d'Água | 9 | O Caudal, O Medo | a água de volta |

O mapa é vendido em pedaços pelo Zé Cururu, um sapo cordelista que está escondido em cada região. Siga o som da viola e os papéis no chão.

O jogo guarda sozinho, no próprio navegador, até onde você chegou.

## Comandos

| O que faz | Teclado | Controle |
| --- | --- | --- |
| andar | `←` `→` | direcional ou alavanca |
| pular (segurando, pula mais alto) | `Espaço` | `A` |
| bater; com `↑` ou `↓`, bate para cima ou para baixo | `X` | `X` |
| carreira | `C` | `RT` ou `RB` |
| curar | segurar `V` | segurar `B` |
| faísca, depois que você aprende | `F` | `LT` ou `LB` |
| conversar, ler, deitar na rede | `↑` | `Y` ou para cima |
| descer da prateleira | `↓` + `Espaço` | para baixo + `A` |
| mapa | `M` | `Select` |
| caderno: rótulos, bolsa, recados, ajustes | `I` ou `Esc` | `Start` |

No celular, os botões aparecem na tela, e somem se houver um controle em uso.

O controle é reconhecido assim que você aperta um botão, e as dicas do jogo passam a mostrar os botões dele. Em controles com ✕ ○ □ △ vale o lugar: `A` é o ✕, `B` é o ○, `X` é o □ e `Y` é o △. No caderno, em Ajustes, dá para trocar os botões e desligar a vibração.

## Como é feito

JavaScript puro, sem bibliotecas. Todo desenho, toda música e todo barulho são feitos por código quando a página abre.

- `fonte/`: as partes do jogo
- `docs/`: a página publicada, só com o jogo
- `monta.mjs`: junta as partes de `fonte/` nas páginas prontas
- [`ESTUDO.md`](ESTUDO.md): o que se aprendeu com Hollow Knight e Silksong, e como virou coisa daqui

Depois de mexer em `fonte/`, rode com o Node instalado:

```
node monta.mjs
```

Isso refaz `docs/index.html` e cria também `oficina.html`, uma página de trabalho com atalhos para cada região e cada chefe, as músicas para ouvir, o ateliê de roupas e armas, o álbum de bichos e o mapa inteiro.
