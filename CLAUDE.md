# Calango: como trabalhar neste projeto

Jogo 2D de exploração e luta com um calango nordestino, para o navegador. JavaScript puro, sem bibliotecas: desenho, música e barulho saem do código. Quem decide olha o jogo, não o código: fale português simples, sem jargão, e mostre coisa que dê para jogar.

## Combinados (valem mais que tudo abaixo)

1. **Ideia nova só entra depois de conversa.** Mecânica, item, personagem, história, fase, menu, mudança de regra: traga duas ou três opções curtas, diga qual você prefere e por quê, e espere a escolha. Pedido com mais de um jeito de resolver também conta como ideia.
2. **Defeito e pedido direto podem ser feitos na hora.** Depois conte o que mudou, em palavras de quem joga.
3. **Todo trabalho é em branch.** A `main` é a versão que os amigos jogam. Só vai para lá o que o dono do jogo **testou e autorizou**, versão por versão. Autorização antiga não vale para versão nova.
4. **Nada vai para a internet sem ok**: nem branch, nem página, nem mudança de configuração do repositório.
5. **Nada pessoal no código, nos textos, nos commits ou nas páginas**: nome, e-mail, cidade, caminho de pasta do computador.
6. **O jogo é original.** Hollow Knight, Silksong, Dark Souls e Blasphemous são estudo ([ESTUDO.md](ESTUDO.md)), não molde: nada de nomes, personagens, visual, música ou fases deles. Marca de verdade também não entra.

## Comandos

```
node monta.mjs                  # refaz docs/index.html (o jogo) e oficina.html (página de trabalho, fora do git)
node testes/serve.mjs           # abre o jogo desta pasta em http://localhost:8123, para testar antes de publicar (/oficina: página de trabalho, com atalhos; /amostra/nome: ideia em conversa, guardada em amostras/, fora do git e do jogo)
node testes/roda.mjs regras     # testes sem navegador: uns dois minutos
node testes/roda.mjs            # todos os testes, poucos por vez e com prioridade baixa
node testes/roda.mjs salva fins1   # só os que pedir; a saída fica em testes/saida/r/
node testes/comeco.mjs                     # o começo jogado com as teclas de verdade, do zero até ganhar a caixa (FOTOS=1 guarda uma foto de cada passo)
node testes/duelo.mjs onca,boi 12 .35      # jogador automático contra chefes: vitórias, tempo e dano (ARMA=picole ou ARMA=espinho troca a arma; SEMFOGO=1 não usa fogos)
node testes/alvo.mjs 1/4                   # o que se vê do golpe contra o que ele acerta
node testes/presos.mjs 1/4 nada            # existe lugar de onde não se sai sem poder nenhum?
node testes/travado.mjs 1/4                # e com qualquer mistura de poderes? (demora; são quatro partes, uma de cada vez: com o computador ocupado a busca fica sem tempo e marca "?")
node testes/bolsos.mjs                     # grupo de salas de onde não se volta ao Terreiro, no começo do jogo ("tudo 1/2": com todas as misturas de poderes; PULO=.96: com o pulo mais fraco)
node testes/menu.mjs teclas                # o menu da capa, com o que a pessoa usa de verdade (teclas, mouse, toque, controle)
node testes/ondas.mjs "rojao=cola,cola=rojao"   # em que ordem os poderes aparecem, e se todo lugar é alcançável (troca prêmios só na simulação)
node testes/macaco.mjs 1/4                 # teclas à toa em todas as salas: ele entra na pedra, sai do mundo, alguma conta quebra?
node testes/atoa.mjs 7 60 celular          # o mesmo na página de verdade: teclas, cliques, toques, caderno e recargas sem ordem (semente, segundos)
node testes/dinheiro.mjs                   # quanto dinheiro o jogo dá, contando os presentes, contra quanto ele cobra
node testes/travas.mjs                     # pontinha de pedra que segura o passo ou a caixa que desliza, no mapa inteiro
node testes/chegada.mjs 66                 # alguém bate no calango assim que ele entra numa sala, a pé ou de caminhão?
node testes/pintado.mjs 1/3                # tudo que segura e depois some (porteira, assoalho podre, parede rachada) está desenhado?
node testes/suave.mjs b9:4 b1:20           # o jogo dá soquinho enquanto as salas em volta são pintadas?
node testes/foto.mjs saida.jpg v1:52,17 r:24,14   # foto do que se vê em cada lugar (sala:x,y em blocos)
node testes/inteira.mjs a4.jpg a4          # foto de uma sala inteira, em testes/saida/fotos
```

Os testes de tela precisam do Chrome ou do Edge (`CHROME=caminho` se ele não achar). `docs/index.html` é gerado: nunca edite à mão, e refaça antes de cada commit que mexe em `fonte/`.

## Onde fica cada coisa

`monta.mjs` junta os arquivos de `fonte/` em ordem alfabética, num escopo só. Os de 01 a 08 só pintam e rodam também num ajudante em segundo plano; por isso não podem usar `document` nem nada do jogo.

| Arquivos | O que são |
| --- | --- |
| `03*`, `04a-ligas` | as salas, escritas em blocos de 16 unidades, e que porta dá em que porta |
| `02*`, `04`–`08*` | pintura do cenário |
| `09b`–`09e` | instrumentos, banda e músicas |
| `10`, `11` | o calango: roupas, armas e poses |
| `12*` | desenho de bichos, chefes, tesouros e gente (`12k-lagartos`: os donos das caudas; `12n-lendas`: as assombrações) |
| `13-jogo` | física, golpes, bichos, cauda, dinheiro |
| `13a`, `13b`, `13c`–`13i*` | nadar, riscada longa, candeia; regra geral das lutas; um arquivo por chefe |
| `13a1-gole` | a cura: beber água da quartinha |
| `13a2-corpo`, `13a3-fogos` | andar na parede e no teto, fechar-se na caixa e deslizar; busca-pé, rojão, bombinha e as mosquinhas da vida |
| `13g1-rotulos`, `13n-promessas` | o que cada rótulo faz, onde cola e com quem combina; as seis promessas do cruzeiro |
| `13h2-donos`, `13h3-a-pe` | quem volta para a Vila: os lagartos, quando a cauda é achada, e os outros, a pé, depois de um favor |
| `13m-lendas`, `14h-lendas` | as assombrações do Engenho: a regra de cada uma, e como aparecem na tela |
| `14i-poderes`, `14j-promessas` | os poderes e as promessas na tela: caixa, fogos, mosquinhas, vela, pedra, ex-votos |
| `13f1-mobs`, `13g`, `13h-gente` | comportamento dos bichos; placas e recados; personagens, vendas e sinetas |
| `14*` | efeitos, chefes na tela, lente, xilogravura |
| `15*` | a tela, as dicas de botão, o maestro, os folhetos, a viagem de caminhão, os finais |
| `16*` | mapa, caderno, controle de videogame, menu da capa (`16d-menu`) |
| `17*` | só da oficina, não vão para o jogo |
| `18-inicio` | teclado, toque, progresso guardado, começo |

Nomes que aparecem em todo lugar: `p` é o calango, `cur` a sala de agora, `SALA[id]` as salas, `bichos` os vivos, `caidos` os derrotados, `fera` o chefe em luta, `estado` a fase do jogo (`jogo`, `fala`, `viagem`…), `T` o bloco de 16. O passo do jogo roda 60 vezes por segundo.

## Regras da casa

**Luta**
- O que se vê, apanha. A área do golpe é a meia-lua desenhada, e o corpo de bicho e de chefe é o do desenho (`alvoDe`, `CORPO_DE`, `corpoTodo`). Mudou o desenho, confira com `alvo.mjs`.
- O que não sente dor (casca, cauda solta, corpo de fogo) responde: tinido, faísca e, na primeira vez, uma dica.
- Todo golpe de chefe avisa antes e tem saída (`golpes.mjs` mede boi, carcará e cascavel; os outros, `duelo.mjs`). Mudou alcance, vida ou velocidade, meça com `duelo.mjs` antes e depois.
- Cada arma ganha numa coisa e perde em outra; nenhuma pode ser melhor em tudo. Arma pesada levanta o braço antes (`preparo`).
- Bicho derrotado fica no chão e só volta quando o calango deita na rede ou foge. Não é guardado no progresso de propósito: abrir o jogo é acordar na rede.

**História**
- Só lagarto larga cauda. Bicho que não é lagarto volta de outro jeito.
- O calango tem a cauda dele o tempo todo: ninguém pode falar como se ele procurasse a própria.
- Assombração é lenda do Nordeste, com uma regra só. O que um vizinho ensina tem de ser o que o jogo faz (`lendas.mjs`, e `lendas-tela.mjs` na tela, com as teclas).

**Fases**
- De todo lugar se sai, com os poderes que a pessoa tem naquela hora. Poder que abre caminho nunca pode ser preciso para voltar (`presos.mjs`, com `nada` ou com a lista de poderes; `travado.mjs` confere todas as misturas, porque a pessoa pode pular um chefe e ir longe sem o poder dele).
- Sair de uma sala para outra igualmente fechada não é sair: o `bolsos.mjs` confere se de cada porta dá para voltar ao Terreiro.
- Degrau de subida tem até 3 blocos. O pulo inteiro sobe 3,8: um de 4 parece que dá, e não dá. Se é para ficar fora do alcance, que se veja de longe (5 ou mais).
- O caminho obrigatório ensina aos poucos. O difícil é opcional.
- Nada de quicar em espinho no caminho obrigatório, nem bola de espinho por cima de passagem que já tem espinho embaixo.
- Por onde se sobe tem de ser óbvio. Toda moeda tem de dar para pegar sem malabarismo.
- Pedra firme tem beirada clara; enfeite fica atrás da névoa e sem contorno; espinho tem ponta vermelha e contorno preto; o que se pega brilha. Uma coisa nunca pode parecer outra.
- Na parede e no teto se anda segurando `↑`, e isso gasta fôlego. Pedra com limo não segura.
- Fresta baixa tem um bloco de altura e chão plano: só passa deslizando na caixa. A primeira aparece logo depois de ganhar o poder, para ensinar.
- Quem entra numa sala vê antes de apanhar: nenhum bicho nasce nem ronda em cima de uma chegada (`13g-recheio.js` já afasta; `chegada.mjs` confere).
- Saída pelo teto, a céu aberto, tem beira de pedra e feixe de luz (`beiraNoCeu`, em `03-mundo.js`): céu sozinho não parece caminho.
- Tudo que segura o calango aparece desenhado (`pintado.mjs`), e nenhuma pontinha de pedra trava o passo (`travas.mjs`).
- Água funda tem placa, e quem afunda ouve onde achar a cabaça. O fundo da água nunca vale como lugar seguro para voltar.
- Rótulo grande cabe na frente e nas costas; pequeno, nos lados. O texto do rótulo, do par e da promessa diz exatamente o que o jogo faz (`rotulos.mjs`, `juras.mjs`).
- Promessa quebrada se tenta de novo, sem castigo. O que se ganha com ela é para sempre.
- Uma moeda vale um tostão. Uma passada pelo jogo dá entre 1,2 e 1,8 vez o que há para comprar (`dinheiro.mjs`).
- Moeda é achado, não enfeite: um ou dois trios por sala, onde foi preciso procurar.
- Sineta fica dentro da região, numa sala com rede, nunca na entrada, e funciona também para quem ainda não conhece Seu Barrica.
- Chegou uma queixa: conserte e procure o mesmo problema no mapa inteiro.

**Capa**
- O jogo abre no menu: Continuar, Novo jogo, Ajustes e Créditos. Há sempre um item escolhido, e seta, mouse, dedo e controle mexem na mesma marca. Mudou o menu, confira com `menu.mjs` e em tela pequena.
- Novo jogo com partida guardada pergunta antes de apagar, com Voltar já escolhido.
- Nos créditos não entra nome de ninguém sem a pessoa pedir.

**Textos**
- Português do sertão, frase curta, humor seco. Cordel tem métrica (sete sílabas) e rima.
- A legenda de teclas embaixo do jogo mostra só o que ele já ganhou (classes `so-caixa`, `so-fogo`, `so-fogos` em `casca-oficina.html`; a do controle fica em `15b-dicas.js`).
- Nome de botão nunca vai escrito à mão: use `{pular}`, `{aperte conversa}` e os outros de `15b-dicas.js`, que viram a tecla, o toque ou o botão do controle de quem está jogando.
- Texto novo passa por `cortados.mjs`, em tela de computador e de celular.

**Progresso guardado**
- Fica no navegador (`progresso()` e `repoe()` em `18-inicio.js`). Nome de sala, item ou sineta que muda precisa de tradução na hora de abrir uma partida antiga: ninguém pode perder o que já fez. (As partidas dos protótipos foram a exceção: o dono do jogo autorizou apagar, e a gaveta velha é esvaziada ao abrir.) Exemplo: `SINETA_MUDOU`, em `18-inicio.js`.
- O que se ganha tem de estar lá quando o jogo é fechado e aberto de novo. O `salva.mjs antigas` guarda uma partida com tudo o que existe e confere; conjunto novo em `progresso()` entra na lista dele.

## O que costuma pegar

- Boneco muito maior que o calango para o jogo na primeira vez que aparece. Ponha o tamanho dele em `PONTOS_DE` (`09-boneco.js`) e deixe pronto na porta da sala (`CUSTOSOS`, em `14e0-molde.js`).
- Moeda nova em sala antiga vai em `ouro2`: a partida guardada conta as moedas pela ordem. Moeda ou cofrinho que sai vira `-` na lista, para a conta dos outros não mudar.
- Saída pelo teto pede uma prateleira bem debaixo da abertura. Mexeu nas prateleiras de uma sala, rode `ondas.mjs` e veja se as salas continuam aparecendo na mesma ordem.
- Todos os arquivos dividem os mesmos nomes. Antes de criar uma função ou constante, procure se o nome já existe. Desenhos em `BI` também não podem repetir nome. O `nomes.mjs` confere, no jogo e na oficina.
- A primeira vez que o navegador desenha de um jeito novo (risco em degradê, imagem com largura quebrada), a placa de vídeo para por um quarto de segundo, até quando quem pinta é o ajudante. Prefira forma cheia; o que não der para trocar vai em `ensaiaFase` (`14c-fase.js`), que roda atrás da tela de abertura.
- Risco tracejado dentro de um recorte (`clip`) também dá tranco. Calcule o arco que aparece, como em `lendaFrente` (`14h-lendas.js`).
- Planta de fundo que se repete é pintada uma vez só (`plantaUma`, em `08d-mata.js`). Refazer dezenas delas em cada sala dá soquinho no passeio; mudou um fundo, confira com `suave.mjs`.
- Nos testes de página, as variáveis do teste começam com `zz_`, para não apagar as do jogo.
- O corpo dele muda de tamanho: 10×20 em pé, 24×12 na caixa. Quem diz se há lugar é `cabe()`, e quem troca é `mudaCorpo()`. Mexeu no passo, no corpo ou numa balsa, rode `macaco.mjs`: ele acha jeito de entrar na pedra que ninguém imagina.
- `chaoEm(x,y)` é o relevo da sala e não vê prateleiras; `pisoAbaixo(x,y,n)` vê.
- Os testes sem navegador (`regras.mjs`) carregam só as regras. Função de tela usada em `13*` precisa de uma versão muda lá.
- O computador é de quem joga: testes rodam com prioridade baixa, poucos por vez, e fecham o navegador que abriram.

## Do pedido até a `main`

1. Conversar, se for ideia. 2. Criar ou continuar a branch. 3. Fazer, olhando fotos do que mudou. 4. `node monta.mjs` e `node testes/roda.mjs`. 5. Commit na branch, com a frase dizendo o que muda para quem joga. 6. Mostrar a versão de teste e esperar a pessoa jogar. 7. Só com o ok dela, levar para a `main` e conferir a página publicada.
