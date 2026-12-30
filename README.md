# Calango

![O calango de chapéu de couro, armadura de caixa de fósforo e palito na mão](docs/capa.jpg)

Jogo 2D de exploração e luta com um calango nordestino. A armadura dele é uma caixa de fósforo e a arma é um palito. Quando perde, ele não morre: foge e deixa a cauda para trás com o dinheiro. Dá para voltar e pegar, mas, se perder de novo antes disso, já era.

**[Jogar no navegador](https://adryannmillos.github.io/calango/)**, no computador ou no celular, com teclado, toque ou controle de videogame.

Veio a seca, e a Vila de Barro inteira foi embora num caminhão. Calango, quando se assusta, larga a cauda: ficou um rastro delas pela estrada. Bibiana, a irmã mais velha, foi buscar água para a viagem, e o caminhão não esperou. Sete anos depois, ele é o único que volta, e volta por ela.

Ainda é um protótipo. São nove regiões e 99 lugares, com 37 bichos, 18 chefes, música própria em cada região e em cada chefe, uma abertura em cordel e dois finais.

| Região | Lugares | Chefes | O que se ganha por lá |
| --- | --- | --- | --- |
| Vila de Barro | 13 | La Ursa, Boi de Barro | busca-pé, o jeito de se fechar na caixa e deslizar, e o chifre que quebra parede rachada |
| Serra do Lajedo | 12 | Zé Bolão, Carcará-Rei | penas para um segundo pulo e a riscada longa (segurar e soltar o golpe) |
| Gruta do Chocalho | 10 | Caranguejeira, Dona Cascavel | guizo que espanta bicho pequeno enquanto ele bebe |
| Furna das Pinturas | 9 | Onça-Pintada | bombinha, que fura assoalho podre |
| Caatinga Branca | 12 | Cabriola, Bibiana | andar na parede e no teto, rojão e a cabaça de nadar |
| Açude do Coronel | 11 | Coronel Teiú, Boitatá | a primeira carranca |
| Engenho Mal-Assombrado | 12 | Perna Cabeluda, Quibungo, Rasga-Mortalha, Mestre Mamulengo | mais uma mosquinha de vida e outra carranca |
| Brejo da Fulozinha | 11 | Comadre Fulozinha | a carranca que falta |
| Olho d'Água | 9 | O Caudal, O Medo | a água de volta |

O mapa é vendido em pedaços pelo Zé Cururu, um sapo cordelista que está escondido em cada região. Siga o som da viola e os papéis no chão.

O Engenho é a casa das assombrações do Nordeste: Papa-Figo, Num-se-pode, Perna Cabeluda, Quibungo, Emparedada, cobra de ouro, botija e Rasga-Mortalha. Cada uma tem uma regra, e quem volta para a Vila ensina.

A vida dele são mosquinhas dentro da caixa. Rótulos achados pelo sertão se colam na frente, nos lados e nas costas dela, e mudam o jeito de lutar; alguns combinam. No cruzeiro do Mirante, ele pode fazer promessa: cumpriu, o prêmio fica para sempre.

O jogo guarda sozinho, no próprio navegador, até onde você chegou. Na volta, é só escolher Continuar no menu.

## Comandos

| O que faz | Teclado | Controle |
| --- | --- | --- |
| andar | `←` `→` | direcional ou alavanca |
| pular (segurando, pula mais alto) | `Espaço` | `A` |
| bater; com `↑` ou `↓`, bate para cima ou para baixo | `X` | `X` |
| fechar a caixa e deslizar, depois de ganhar | `C` | `RT` ou `RB` |
| beber da quartinha, que é a cura | `V` | `B` |
| busca-pé; com `↑`, rojão; com `↓`, bombinha, depois de ganhar | `F` | `LT` ou `LB` |
| andar na parede e no teto, depois de aprender | `↑` encostado na pedra | para cima, encostado na pedra |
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
- `testes/`: jogadores automáticos e conferências do mapa, das lutas e das telas (`node testes/roda.mjs`)
- [`CLAUDE.md`](CLAUDE.md): os combinados e as regras da casa para quem for mexer no jogo
- [`ESTUDO.md`](ESTUDO.md): o que se aprendeu com outros jogos, e como virou coisa daqui

Depois de mexer em `fonte/`, rode com o Node instalado:

```
node monta.mjs
```

Isso refaz `docs/index.html` e cria também `oficina.html`, uma página de trabalho com atalhos para cada região e cada chefe, as músicas para ouvir, o ateliê de roupas e armas, o álbum de bichos e o mapa inteiro.
