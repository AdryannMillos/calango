# Calango

![O calango de chapéu de couro, armadura de caixa de fósforo e palito na mão](docs/capa.jpg)

Jogo 2D de exploração e luta com um calango nordestino. A armadura dele é uma caixa de fósforo e a arma é um palito. Quando perde, ele não morre: foge e deixa a cauda para trás com o dinheiro. Dá para voltar e pegar, mas, se perder de novo antes disso, já era.

**[Jogar no navegador](https://adryannmillos.github.io/calango/)**, no computador ou no celular.

Ainda é um protótipo. São quatro mapas de três áreas cada, ligados em laços, e um chefe em cada mapa. Na dúvida, o Sapo cordelista, no Terreiro, diz para onde ir.

| Mapa | Áreas | Chefe | O que ele deixa |
| --- | --- | --- | --- |
| Vila de Barro | Terreiro, Feira de Barro, Olaria | Boi de Barro | chifre que quebra parede rachada |
| Serra do Lajedo | Lajedo, Lajedo alto, Ninho do Carcará | Carcará-Rei | penas para um segundo pulo no ar |
| Gruta do Chocalho | Boca da gruta, Rio escondido, Toca da cascavel | Dona Cascavel | guizo que faz a cura levar metade do tempo |
| Furna das Pinturas | Fundo da cacimba, Galeria das mãos, Salão das pinturas | Onça-Pintada | um tição, que aumenta a vida |

Na Feira de Barro dá para gastar os tostões em arma, roupa e vida. O jogo guarda sozinho, no próprio navegador, até onde você chegou.

## Comandos

| Tecla | O que faz |
| --- | --- |
| `←` `→` | andar |
| `Espaço` | pular (segurando, pula mais alto) |
| `X` | bater; com `↑` ou `↓`, bate para cima ou para baixo |
| `C` | carreira |
| segurar `V` | curar |
| `↑` | conversar, ler, deitar na rede |
| `↓` + `Espaço` | descer da prateleira |
| `M` | mapa |

No celular, os botões aparecem na tela.

## Como é feito

JavaScript puro, sem bibliotecas. Toda a arte é desenhada por código quando a página abre.

- `fonte/`: as partes do jogo
- `docs/`: a página publicada, só com o jogo
- `monta.mjs`: junta as partes de `fonte/` nas páginas prontas

Depois de mexer em `fonte/`, rode com o Node instalado:

```
node monta.mjs
```

Isso refaz `docs/index.html` e cria também `oficina.html`, uma página de trabalho com atalhos para os chefes, o ateliê de roupas e armas, o mapa inteiro e a comparação com uma versão antiga.
