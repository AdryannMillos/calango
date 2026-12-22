# Calango

![O calango de chapéu de couro, armadura de caixa de fósforo e palito na mão](docs/capa.jpg)

Jogo 2D de exploração e luta com um calango nordestino. A armadura dele é uma caixa de fósforo e a arma é um palito. Quando perde, ele não morre: foge e deixa a cauda para trás com o dinheiro. Dá para voltar e pegar, mas, se perder de novo antes disso, já era.

**[Jogar no navegador](https://adryannmillos.github.io/calango/)**, no computador ou no celular.

Ainda é um protótipo: são cinco salas ligadas em laço, com uma chefe no Salão das pinturas.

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

Isso refaz `docs/index.html` e cria também `oficina.html`, uma página de trabalho com o ateliê de roupas e armas e a comparação com a versão antiga.
