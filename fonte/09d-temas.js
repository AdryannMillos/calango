/* ---------- as músicas: um tema para cada região. A "cantiga da volta" é a melodia do jogo e volta escondida em vários deles ---------- */
const CANTIGA=['b4:6 a4:2 g4:4 e4:4 | g4:8 d4:8 | e4:6 g4:2 a4:4 c5:4 | b4:12 -:4 | b4:6 a4:2 g4:4 e4:4 | g4:4 f4:12 | e4:6 d4:2 f4:4 a4:4 | g4:12 -:4',
 'd5:6 c5:2 b4:4 a4:4 | c5:8 a4:8 | b4:6 a4:2 g4:4 f4:4 | a4:12 -:4 | g4:6 a4:2 b4:4 d5:4 | c5:8 a4:8 | f4:6 g4:2 a4:4 f4:4 | g4:12 -:4'],
 CANTIGA_ESCURA=['bb4:6 a4:2 g4:4 eb4:4 | g4:8 d4:8 | eb4:6 g4:2 a4:4 c5:4 | bb4:12 -:4 | bb4:6 a4:2 g4:4 eb4:4 | g4:4 f4:12 | eb4:6 d4:2 f4:4 a4:4 | g4:12 -:4',
 'd5:6 c5:2 bb4:4 a4:4 | c5:8 a4:8 | bb4:6 a4:2 g4:4 f4:4 | a4:12 -:4 | g4:6 a4:2 bb4:4 d5:4 | eb5:8 c5:8 | d5:6 c5:2 bb4:4 a4:4 | g4:12 -:4'],
 AC_A='G G C G Em F Dm G',AC_B='G F G F G F F G';
tema('titulo',{bpm:70,esc:'g a b c d e f',forma:'A B A1 B1',eco:1.3,
 base:[['viola','0.2.4.2.1.3.4.3.',.36,1,{pan:-.25}],['bordao','0_______________',.13,1],['baixo','0.......1.......',.4,1],['triangulo','O...............',.05,1],['zabumba','X.....x.........',.2,1]],
 A:{ac:AC_A,m:[['sanfona',.42,1,CANTIGA[0],{orn:.3}]]},
 B:{ac:AC_B,m:[['sanfona',.42,1,CANTIGA[1],{orn:.3}],['pifano',.16,1,CANTIGA[1],{par:2,pan:.3}]]},
 A1:{de:'A',m:[['rabeca',.42,1,CANTIGA[0],{orn:.3}],['caixinha',.13,1,CANTIGA[0],{oit:1,pan:.35}]]},
 B1:{de:'B',m:[['rabeca',.4,1,CANTIGA[1]],['sanfona',.24,1,CANTIGA[1],{par:-2,pan:-.2}],['coro',.12,1,'g4:16 | f4:16 | g4:16 | f4:16 | g4:16 | a4:16 | f4:16 | g4:16',{pan:.2}]]}});
/* Vila de Barro: baião de fim de tarde */
tema('vila',{bpm:100,esc:'g a b c d e f',forma:'A A1 B A C B1',
 base:[['viola','0.2.4.2.1.3.4.2.',.32,1,{pan:-.3}],['baixo','0..0..1.0..1..0.',.5,2],['sanfona','..#_..#_..#_..#_',.09,2,{pan:.3}],['zabumba','X..x..b.X..x..b.',.5,2],['triangulo','ccOcccOcccOcccOc',.1,2],['ganza','x.X.x.X.x.X.x.X.',.12,2],['bordao','0_______________',.1,0]],
 vira:{zabumba:'X..x..X.X.x.XxX.'},
 A:{ac:'G G F F C G F G',m:[['sanfona',.4,1,'-:2 d4:2 g4:2 a4:2 b4:3 b4:3 a4:2 | b4:3 g4:5 -:2 g4:2 a4:2 b4:2 | c5:3 c5:3 b4:2 a4:3 f4:3 g4:2 | a4:8 -:4 f4:2 g4:2 | e4:2 g4:2 c5:2 e5:2 d5:3 c5:3 b4:2 | d5:3 b4:5 -:2 b4:2 a4:2 g4:2 | f4:3 a4:3 g4:2 f4:3 e4:3 d4:2 | g4:10 -:6',{orn:.25}]]},
 A1:{de:'A',m:[['pifano',.3,1,'-:2 d5:2 g5:2 a5:2 b5:3 b5:3 a5:2 | b5:3 g5:5 -:2 g5:2 a5:2 b5:2 | c6:3 c6:3 b5:2 a5:3 f5:3 g5:2 | a5:8 -:4 f5:2 g5:2 | e5:2 g5:2 c6:2 e6:2 d6:3 c6:3 b5:2 | d6:3 b5:5 -:2 b5:2 a5:2 g5:2 | f5:3 a5:3 g5:2 f5:3 e5:3 d5:2 | g5:10 -:6',{pan:.2}],['sanfona',.18,2,'b3:16 | b3:16 | a3:16 | c4:16 | c4:16 | b3:16 | a3:16 | b3:12 -:4']]},
 B:{ac:'Em Em C G Am F Dm G',m:[['rabeca',.36,1,'e5:4 d5:2 b4:2 g4:4 b4:4 | e5:3 d5:3 b4:2 g4:8 | c5:4 b4:2 g4:2 e4:4 g4:4 | d5:12 -:4 | c5:3 c5:3 a4:2 e5:3 e5:3 c5:2 | d5:3 c5:3 a4:2 f4:8 | a4:4 g4:2 f4:2 e4:4 d4:4 | g4:12 -:4',{orn:.3}]]},
 B1:{de:'B',m:[['sanfona',.36,1,'e5:4 d5:2 b4:2 g4:4 b4:4 | e5:3 d5:3 b4:2 g4:8 | c5:4 b4:2 g4:2 e4:4 g4:4 | d5:12 -:4 | c5:3 c5:3 a4:2 e5:3 e5:3 c5:2 | d5:3 c5:3 a4:2 f4:8 | a4:4 g4:2 f4:2 e4:4 d4:4 | g4:12 -:4',{orn:.3}],['pifano',.18,2,'g5:4 f5:2 d5:2 b4:4 d5:4 | g5:3 f5:3 d5:2 b4:8 | e5:4 d5:2 b4:2 g4:4 b4:4 | f5:12 -:4 | e5:3 e5:3 c5:2 g5:3 g5:3 e5:2 | f5:3 e5:3 c5:2 a4:8 | c5:4 b4:2 a4:2 g4:4 f4:4 | b4:12 -:4',{pan:.3}]]},
 C:{ac:AC_A,m:[['viola',.4,1,CANTIGA[0]],['rabeca',.26,2,CANTIGA[0],{par:-2,pan:.2}]]}});
/* Serra do Lajedo: banda de pífanos, caixa e zabumba lá no alto */
tema('serra',{bpm:104,esc:'d e f# g# a b c',forma:'A A1 B A C',eco:1.3,
 base:[['bordao','0_______________',.13,1],['viola','0...2...4...2...',.2,0,{pan:-.3}],['zabumba','X..X..x.X..X.x..',.46,2],['caixa','X.xxX.xxX.xxXxxx',.17,2],['baixo','0..0..1.0..0..1.',.34,2]],
 vira:{caixa:'XxxXxxXxXxXxrXXX',zabumba:'X..X..X.X.X.XxX.'},
 A:{ac:'D D D C D D C D',m:[['pifano',.34,1,'d5:2 e5:1 f#5:1 a5:4 g#5:2 f#5:2 e5:4 | f#5:3 e5:3 d5:2 e5:8 | f#5:2 g#5:1 a5:1 b5:4 a5:2 g#5:2 f#5:4 | e5:3 d5:3 c5:2 e5:8 | a5:4 f#5:2 d5:2 a5:3 b5:3 a5:2 | g#5:3 f#5:3 e5:2 f#5:8 | g5:3 e5:3 c5:2 d5:2 e5:2 c5:4 | d5:10 -:6',{pan:-.15}],['prato',.0001,2,'-:16 | -:16 | -:16 | -:16 | -:16 | -:16 | -:16 | -:16']]},
 A1:{de:'A',m:[['pifano',.32,1,'d5:2 e5:1 f#5:1 a5:4 g#5:2 f#5:2 e5:4 | f#5:3 e5:3 d5:2 e5:8 | f#5:2 g#5:1 a5:1 b5:4 a5:2 g#5:2 f#5:4 | e5:3 d5:3 c5:2 e5:8 | a5:4 f#5:2 d5:2 a5:3 b5:3 a5:2 | g#5:3 f#5:3 e5:2 f#5:8 | g5:3 e5:3 c5:2 d5:2 e5:2 c5:4 | d5:10 -:6',{pan:-.2}],['pifano',.22,1,'d5:2 e5:1 f#5:1 a5:4 g#5:2 f#5:2 e5:4 | f#5:3 e5:3 d5:2 e5:8 | f#5:2 g#5:1 a5:1 b5:4 a5:2 g#5:2 f#5:4 | e5:3 d5:3 c5:2 e5:8 | a5:4 f#5:2 d5:2 a5:3 b5:3 a5:2 | g#5:3 f#5:3 e5:2 f#5:8 | g5:3 e5:3 c5:2 d5:2 e5:2 c5:4 | d5:10 -:6',{par:-2,pan:.25}]]},
 B:{ac:'Em Em D D C C D D',m:[['pifano',.32,1,'b5:3 a5:3 g5:2 e5:4 g5:4 | b5:6 a5:2 g5:8 | a5:3 g5:3 f#5:2 d5:4 f#5:4 | a5:12 -:4 | g5:3 f#5:3 e5:2 c5:4 e5:4 | g5:6 e5:2 c5:8 | d5:2 e5:2 f#5:2 g#5:2 a5:2 f#5:2 e5:2 d5:2 | d5:12 -:4'],['rabeca',.2,2,'g4:16 | e4:16 | f#4:16 | d4:16 | e4:16 | g4:16 | f#4:8 a4:8 | d4:12 -:4',{pan:.3}]]},
 C:{ac:'D C D C G D C D',sem:['caixa'],m:[['sanfona',.3,1,'f#4:6 e4:2 d4:4 a4:4 | g4:8 e4:8 | f#4:6 g#4:2 a4:4 f#4:4 | e4:12 -:4 | b4:6 a4:2 g4:4 d4:4 | f#4:8 a4:8 | g4:6 e4:2 d4:4 c4:4 | d4:12 -:4',{orn:.3}],['pifano',.18,2,'-:16 | -:8 g5:2 e5:2 c5:4 | -:16 | -:8 e5:2 g5:2 a5:4 | -:16 | -:8 a5:2 f#5:2 d5:4 | -:16 | -:4 a5:2 g#5:2 f#5:2 e5:2 d5:4',{pan:.3}]]}});
/* Gruta do Chocalho: goteira, sino de boi e muito eco */
tema('gruta',{bpm:66,esc:'e f# g a b c d',forma:'A B A C',eco:2,
 base:[['bordao','0_______________',.2,1],['marimba','..3.....5...4...',.2,1,{pan:-.35}],['tambor','X.....x...X.....',.34,2],['ganza','x.X.x.X.x.X.x.X.',.16,2,{pan:.3}],['baixo','0.....0...1.....',.42,2]],
 A:{ac:'Em Em D Em C D Em Em',m:[['choca',.26,1,'e4:6 g4:2 b4:8 | -:16 | d4:6 f#4:2 a4:8 | -:8 e4:4 g4:4 | c5:6 b4:2 g4:8 | a4:6 f#4:2 d4:8 | e4:16 | -:16',{pan:.2}]]},
 B:{ac:'Em Em D Em C Bm Em Em',m:[['rabeca',.28,1,'e4:8 f#4:4 g4:4 | b4:12 a4:4 | f#4:8 d4:4 a4:4 | g4:12 f#4:2 e4:2 | e4:8 g4:4 c5:4 | b4:8 a4:4 f#4:4 | g4:6 f#4:2 e4:8 | -:16',{orn:.4}],['choca',.18,1,'-:16 | -:8 e5:4 b4:4 | -:16 | -:8 b4:4 g4:4 | -:16 | -:8 d5:4 f#4:4 | -:16 | -:4 e4:4 g4:4 b4:4',{pan:.35}]]},
 C:{ac:'Am Am Em Em C D Em Em',m:[['coro',.2,1,'c4:16 | e4:16 | b3:16 | g3:16 | e4:16 | f#4:16 | e4:16 | _:12 -:4'],['choca',.2,1,'a4:4 c5:4 e5:8 | -:16 | g4:4 b4:4 e5:8 | -:16 | g4:4 e4:4 c4:8 | a4:4 f#4:4 d4:8 | e4:4 b4:12 | -:16',{pan:-.2}]]}});
/* Furna das Pinturas: toque de tambor, maracá e uma flauta bem antiga */
tema('furna',{bpm:84,esc:'a c d e g',forma:'A B A1 C',eco:1.5,
 base:[['maraca','X...X...X...X...',.24,1,{pan:.3}],['tambor','X...x...X...x.x.',.42,1],['marimba','0.....2...3.....',.18,1,{pan:-.3}],['tambor','..x...X...x...Xx',.2,2,{pan:-.25}],['palmas','....X.......X...',.12,2],['bordao','0_______________',.13,1]],
 vira:{tambor:'X...x...X.x.XxXx'},
 A:{ac:'Am Am G Am C G Em Am',m:[['pifano',.34,1,'a4:4 c5:2 a4:2 g4:4 e4:4 | g4:6 a4:2 a4:8 | d5:4 c5:2 a4:2 g4:4 d4:4 | e4:6 g4:2 a4:8 | c5:4 d5:2 c5:2 a4:4 g4:4 | d5:6 e5:2 d5:8 | e5:4 d5:2 c5:2 a4:4 g4:4 | a4:12 -:4',{orn:.35}]]},
 A1:{de:'A',m:[['pifano',.3,1,'a5:4 c6:2 a5:2 g5:4 e5:4 | g5:6 a5:2 a5:8 | d6:4 c6:2 a5:2 g5:4 d5:4 | e5:6 g5:2 a5:8 | c6:4 d6:2 c6:2 a5:4 g5:4 | d6:6 e6:2 d6:8 | e6:4 d6:2 c6:2 a5:4 g5:4 | a5:12 -:4',{pan:.15}],['pifano',.24,1,'a4:4 c5:2 a4:2 g4:4 e4:4 | g4:6 a4:2 a4:8 | d5:4 c5:2 a4:2 g4:4 d4:4 | e4:6 g4:2 a4:8 | c5:4 d5:2 c5:2 a4:4 g4:4 | d5:6 e5:2 d5:8 | e5:4 d5:2 c5:2 a4:4 g4:4 | a4:12 -:4',{par:-2,pan:-.2}]]},
 B:{ac:'Am Am G G Am Am G Am',m:[['coro',.3,1,"a3:4 a3:2 c4:2 a3:4 -:4 | g3:4 a3:8 -:4 | d4:4 d4:2 c4:2 a3:4 -:4 | g3:4 g3:8 -:4 | a3:4 a3:2 c4:2 d4:4 -:4 | e4:4 d4:8 -:4 | d4:4 c4:2 a3:2 g3:4 -:4 | a3:12 -:4"],['pifano',.2,1,'-:12 e5:2 g5:2 | a5:2 -:14 | -:12 d5:2 e5:2 | g5:2 -:14 | -:12 g5:2 a5:2 | c6:2 -:14 | -:12 e5:2 d5:2 | a5:4 -:12',{pan:.35}]]},
 C:{ac:'Am Em G Am C G Em Am',so:['maraca','bordao','marimba'],m:[['aboio',.3,1,'e4:12 g4:4 | a4:4 g4:4 e4:8 | d4:8 g4:4 e4:4 | a3:12 -:4 | c4:6 d4:2 e4:4 g4:4 | d4:12 -:4 | e4:6 d4:2 c4:4 b3:4 | a3:12 -:4',{orn:.3}]]}});
/* Caatinga Branca: aboio, o canto comprido de quem chama boi que não vem */
tema('caatinga',{bpm:62,esc:'d e f# g a b c',forma:'A B A C',eco:1.7,
 base:[['viola','0...2...4...3...',.3,1,{pan:-.3}],['bordao','0_______________',.14,1],['zabumba','X.....x.X...b...',.34,2],['triangulo','..c...O...c...O.',.07,2],['baixo','0.....0.1.......',.42,2],['viola','..4.5...6...5.4.',.14,2,{pan:.35}]],
 A:{ac:'D D C D G D C D',m:[['aboio',.36,1,'a4:12 b4:2 a4:2 | a4:4 g4:4 f#4:8 | g4:8 e4:4 g4:4 | f#4:12 -:4 | b4:10 a4:2 g4:4 | a4:8 f#4:8 | e4:6 g4:2 e4:4 c4:4 | d4:12 -:4',{orn:.5}]]},
 B:{ac:'Em C D D Em C G D',m:[['rabeca',.32,1,'g4:4 a4:4 b4:8 | c5:6 b4:2 g4:8 | f#4:4 g4:4 a4:4 d5:4 | a4:12 -:4 | b4:4 a4:4 g4:8 | e4:6 g4:2 c5:8 | b4:4 a4:4 g4:4 b4:4 | a4:12 -:4',{orn:.4}]]},
 C:{ac:'Bm Bm G D Em G C D',m:[['aboio',.26,1,'f#4:12 e4:4 | d4:12 -:4 | g4:8 b4:8 | a4:12 -:4 | g4:8 e4:8 | d4:8 g4:8 | e4:8 g4:8 | f#4:4 e4:4 d4:8'],['rabeca',.22,1,'d5:16 | b4:16 | d5:12 b4:4 | f#4:12 -:4 | b4:16 | b4:12 d5:4 | c5:16 | a4:12 -:4',{pan:.3}]]}});
/* Açude do Coronel: valsa para uma vila que ficou debaixo d'água */
tema('acude',{bpm:92,p:12,esc:'d e f g a b c',forma:'A A1 B C A1',eco:1.5,
 base:[['viola','0.2.4.3.4.2.',.32,1,{pan:-.3}],['bordao','0___________',.1,1],['baixo','0.......1...',.46,2],['zabumba','X.......x...',.3,2],['triangulo','....O...O...',.06,2],['sanfona','....#_..#_..',.08,2,{pan:.3}]],
 A:{ac:'Dm Dm C C F C G Dm',m:[['rabeca',.38,1,'a4:8 d5:4 | f5:6 e5:2 d5:4 | e5:8 c5:4 | g4:12 | a4:6 c5:2 f5:4 | e5:6 d5:2 c5:4 | b4:6 a4:2 g4:4 | a4:12',{orn:.35}],['sino',.12,1,'d4:12 | -:12 | -:12 | -:12 | -:12 | -:12 | -:12 | d4:12',{pan:.4}]]},
 A1:{de:'A',m:[['sanfona',.32,1,'a4:8 d5:4 | f5:6 e5:2 d5:4 | e5:8 c5:4 | g4:12 | a4:6 c5:2 f5:4 | e5:6 d5:2 c5:4 | b4:6 a4:2 g4:4 | a4:12',{orn:.3}],['rabeca',.2,1,'a4:8 d5:4 | f5:6 e5:2 d5:4 | e5:8 c5:4 | g4:12 | a4:6 c5:2 f5:4 | e5:6 d5:2 c5:4 | b4:6 a4:2 g4:4 | a4:12',{par:-2,pan:.25}]]},
 B:{ac:'F F C C G G Dm Dm',m:[['rabeca',.36,1,'f5:8 e5:4 | c5:12 | e5:8 d5:4 | g4:12 | d5:6 e5:2 d5:4 | b4:8 g4:4 | a4:6 b4:2 c5:4 | d5:12',{orn:.3}],['pifano',.16,2,'a5:12 | -:8 c6:4 | g5:12 | -:8 e5:4 | b5:12 | -:8 d5:4 | f5:12 | -:12',{pan:.35}]]},
 C:{ac:'Dm Am Dm Am F C Em Am',so:['viola','bordao'],m:[['caixinha',.24,1,'d5:4 f5:4 a5:4 | e5:4 c5:4 a4:4 | d5:4 f5:4 a5:4 | c6:8 a5:4 | f5:4 a5:4 c6:4 | g5:8 e5:4 | b4:4 e5:4 g5:4 | a5:12'],['sino',.14,1,'d4:12 | a3:12 | d4:12 | a3:12 | f3:12 | c4:12 | e4:12 | a3:12',{pan:-.4}]]}});
/* Engenho Mal-Assombrado: caixinha de música, xote torto e reza atrás da porta */
tema('engenho',{bpm:76,esc:'e f# g a b c d#',forma:'A B A1 C',eco:1.6,
 base:[['sanfona',"..#...#...#...#.",.11,1,{pan:.3}],['baixo','0.......1.......',.44,1],['bloco','X...x...X...x...',.08,1,{pan:-.4}],['zabumba','X.....x.X...x.b.',.36,2],['ganza','x.X.x.X.x.X.x.X.',.1,2],['triangulo','......O.......O.',.05,2]],
 A:{ac:'Em Am B7 Em C Am B7 Em',m:[['caixinha',.3,1,'b4:4 e5:4 g5:4 f#5:4 | e5:6 c5:2 a4:8 | d#5:4 f#5:4 a5:4 g5:2 f#5:2 | e5:8 b4:8 | c5:4 e5:4 g5:4 e5:4 | a5:6 g5:2 e5:4 c5:4 | b4:4 d#5:4 f#5:4 d#5:4 | e5:12 -:4']]},
 A1:{de:'A',m:[['caixinha',.24,1,'b4:4 e5:4 g5:4 f#5:4 | e5:6 c5:2 a4:8 | d#5:4 f#5:4 a5:4 g5:2 f#5:2 | e5:8 b4:8 | c5:4 e5:4 g5:4 e5:4 | a5:6 g5:2 e5:4 c5:4 | b4:4 d#5:4 f#5:4 d#5:4 | e5:12 -:4'],['coro',.2,2,'e4:16 | e4:16 | d#4:16 | e4:16 | e4:16 | c4:16 | b3:16 | b3:12 -:4']]},
 B:{ac:'Am Em B7 Em Am Em B7 B7',m:[['sanfona',.32,1,'c5:6 b4:2 a4:4 e4:4 | g4:6 f#4:2 e4:8 | f#4:4 a4:4 b4:4 d#5:4 | e5:6 b4:2 g4:8 | c5:6 b4:2 e5:4 c5:4 | b4:6 a4:2 g4:4 e4:4 | f#4:4 g4:4 a4:4 f#4:4 | b4:12 -:4',{orn:.4}]]},
 C:{ac:'Em C Am B7 Em C B7 Em',sem:['sanfona'],m:[['coro',.26,1,'b3:12 c4:4 | c4:8 g3:8 | a3:8 c4:8 | b3:12 -:4 | e4:12 b3:4 | c4:8 e4:8 | d#4:8 f#4:8 | e4:12 -:4'],['caixinha',.16,1,'-:12 b5:4 | g5:4 -:12 | -:12 a5:4 | f#5:4 -:12 | -:12 b5:4 | g5:4 -:12 | -:8 d#5:4 f#5:4 | e5:4 -:12',{pan:.35}]]}});
/* Brejo da Fulozinha: coco de roda, palma e assobio que ninguém sabe de onde vem */
tema('brejo',{bpm:108,esc:'a b c d e f# g',forma:'A B A C',eco:1.3,
 base:[['marimba','0.2.3.2.4.2.3.2.',.26,1,{pan:-.25}],['pandeiro','oxXxoxXxoxXxoxXx',.2,2,{pan:.25}],['palmas','..X..X....X..X..',.14,2,{pan:-.4}],['baixo','0..0....1..0....',.46,2],['ganza','xxXxxxXxxxXxxxXx',.12,2],['bordao','0_______________',.1,0],['tambor','x.......x..x....',.24,1]],
 vira:{palmas:'..X..X....XXX.X.'},
 A:{ac:'Am D Am D Am G D Am',m:[['assobio',.24,1,'-:2 a5:2 c6:2 a5:2 e5:4 -:4 | f#5:3 e5:3 d5:2 a4:4 -:4 | -:2 c5:2 e5:2 a5:2 g5:3 e5:5 | f#5:3 a5:3 f#5:2 d5:4 -:4 | -:2 a5:2 c6:2 a5:2 e5:4 g5:4 | b5:3 a5:3 g5:2 d5:4 -:4 | f#5:3 e5:3 d5:2 b4:4 d5:4 | a4:10 -:6',{pan:.25}]]},
 B:{ac:'Am Am G G Am Am D Am',m:[['coro',.22,1,"a3:2 a3:2 c4:2 a3:2 e4:3 e4:3 -:2 | d4:2 c4:2 a3:4 -:8 | g3:2 g3:2 b3:2 g3:2 d4:3 d4:3 -:2 | c4:2 b3:2 g3:4 -:8 | a3:2 a3:2 c4:2 a3:2 e4:3 g4:3 -:2 | f#4:2 e4:2 c4:4 -:8 | f#4:3 e4:3 d4:2 c4:3 b3:3 -:2 | a3:8 -:8"],['assobio',.18,1,'-:16 | -:8 e5:2 g5:2 a5:4 | -:16 | -:8 d5:2 e5:2 g5:4 | -:16 | -:8 g5:2 a5:2 c6:4 | -:16 | -:8 e5:2 c5:2 a4:4',{pan:-.45}]]},
 C:{ac:'C G D Am C G Em Am',m:[['pifano',.26,1,'e5:4 g5:4 c6:3 b5:3 g5:2 | d5:4 g5:4 b5:8 | a5:3 f#5:3 d5:2 f#5:4 a5:4 | e5:12 -:4 | c5:4 e5:4 g5:3 e5:3 c5:2 | b4:4 d5:4 g5:8 | g5:3 e5:3 b4:2 d5:4 e5:4 | a4:12 -:4',{orn:.2}],['marimba',.16,2,'c5:2 -:14 | -:8 b4:2 -:6 | f#5:2 -:14 | -:8 e5:2 -:6 | c5:2 -:14 | -:8 d5:2 -:6 | b4:2 -:14 | a4:2 -:14',{pan:.4}]]}});
/* Olho d'Água: coro lá do fundo e pedaços da cantiga */
tema('olho',{bpm:58,esc:'d e f# g a b c#',forma:'A B C B',eco:2.2,
 base:[['bordao','0_______________',.18,1],['caixinha','..2...4...3...5.',.11,1,{pan:-.35}],['marimba','0.......2.......',.17,1,{pan:.3}],['peito','X.x.............',.26,2],['baixo','0.......0.......',.34,2]],
 A:{ac:'D A Bm G D A G D',m:[['coro',.24,1,'f#4:16 | e4:16 | d4:16 | b3:16 | d4:16 | e4:16 | d4:16 | _:12 -:4'],['sino',.1,1,'d4:16 | -:16 | b3:16 | -:16 | d4:16 | -:16 | g3:16 | d4:16',{pan:.35}]]},
 B:{ac:'D D G D Bm A G D',m:[['caixinha',.26,1,'f#5:6 e5:2 d5:4 b4:4 | d5:8 a4:8 | b4:6 d5:2 e5:4 g5:4 | f#5:12 -:4 | f#5:6 e5:2 d5:4 b4:4 | d5:4 c#5:12 | b4:6 a4:2 b4:4 e5:4 | d5:12 -:4'],['coro',.15,1,'a3:16 | f#3:16 | g3:16 | a3:16 | b3:16 | a3:16 | g3:16 | f#3:12 -:4',{pan:.2}]]},
 C:{ac:'Bm Bm G D Em G A A',m:[['aboio',.2,1,'d4:12 e4:4 | f#4:12 -:4 | g4:8 d4:8 | a4:12 -:4 | g4:8 b4:8 | d5:8 b4:8 | c#5:16 | a4:12 -:4',{orn:.3}],['coro',.16,1,'f#3:16 | b3:16 | b3:16 | f#3:16 | e4:16 | d4:16 | e4:16 | c#4:12 -:4']]}});
/* a viola do sapo, que se ouve antes de ver */
tema('cantoria',{bpm:92,esc:'d e f# g a b c',forma:'A A B',eco:1.2,
 base:[['viola','0.4.3.4.0.4.3.2.',.26,1]],
 A:{ac:'D D C D',m:[['viola',.44,1,'a4:2 a4:1 b4:1 a4:2 f#4:2 a4:3 f#4:3 d4:2 | e4:2 f#4:2 g4:2 a4:2 f#4:6 -:2 | g4:2 g4:1 a4:1 g4:2 e4:2 c5:3 b4:3 g4:2 | a4:2 g4:2 f#4:2 e4:2 d4:6 -:2']]},
 B:{ac:'G D C D',m:[['viola',.44,1,'b4:3 b4:3 d5:2 b4:2 a4:2 g4:4 | a4:3 a4:3 d5:2 a4:2 g4:2 f#4:4 | g4:3 g4:3 c5:2 e4:2 g4:2 c5:4 | b4:2 a4:2 f#4:2 e4:2 d4:8']]}});
/* a Folia da Ursa: frevo rasgado */
tema('folia',{bpm:146,esc:'f g a bb c d e',forma:'A B A1 C',eco:.8,
 base:[['caixa','X.xxXxXx.xXxXxXx',.24,1,{pan:.15}],['zabumba','....X.......X...',.46,1],['tuba','0...1...0...1...',.42,1],['pandeiro','x.X.x.X.x.X.x.X.',.14,1,{pan:-.3}],['sanfona','..#...#...#...#.',.1,1,{pan:.3}],['prato','X...............',.0001,1]],
 vira:{caixa:'XxXxXxXxrXrXXXXX'},
 A:{ac:'F F C7 F Bb F C7 F',m:[['metais',.36,1,'-:2 c5:1 d5:1 f5:2 a5:2 -:2 a5:2 g5:2 f5:2 | a5:3 f5:3 c5:2 d5:2 f5:2 -:4 | -:2 g5:2 e5:2 c5:2 bb4:2 c5:2 e5:2 g5:2 | f5:3 a5:3 f5:2 c5:4 -:4 | -:2 d5:2 f5:2 bb5:2 a5:2 g5:2 f5:2 d5:2 | c5:3 f5:3 a5:2 f5:4 -:4 | g5:2 e5:2 c5:2 e5:2 g5:2 bb5:2 a5:2 g5:2 | f5:4 c5:2 a4:2 f4:4 -:4',{pan:-.1}]]},
 A1:{de:'A',m:[['metais',.32,1,'-:2 c5:1 d5:1 f5:2 a5:2 -:2 a5:2 g5:2 f5:2 | a5:3 f5:3 c5:2 d5:2 f5:2 -:4 | -:2 g5:2 e5:2 c5:2 bb4:2 c5:2 e5:2 g5:2 | f5:3 a5:3 f5:2 c5:4 -:4 | -:2 d5:2 f5:2 bb5:2 a5:2 g5:2 f5:2 d5:2 | c5:3 f5:3 a5:2 f5:4 -:4 | g5:2 e5:2 c5:2 e5:2 g5:2 bb5:2 a5:2 g5:2 | f5:4 c5:2 a4:2 f4:4 -:4',{pan:-.1}],['pifano',.22,1,'-:2 c5:1 d5:1 f5:2 a5:2 -:2 a5:2 g5:2 f5:2 | a5:3 f5:3 c5:2 d5:2 f5:2 -:4 | -:2 g5:2 e5:2 c5:2 bb4:2 c5:2 e5:2 g5:2 | f5:3 a5:3 f5:2 c5:4 -:4 | -:2 d5:2 f5:2 bb5:2 a5:2 g5:2 f5:2 d5:2 | c5:3 f5:3 a5:2 f5:4 -:4 | g5:2 e5:2 c5:2 e5:2 g5:2 bb5:2 a5:2 g5:2 | f5:4 c5:2 a4:2 f4:4 -:4',{par:2,pan:.3}]]},
 B:{ac:'Dm Dm A7 Dm Gm Dm A7 Dm',m:[['metais',.34,1,"d5:2 d5:2 f5:2 d5:2 a5:3 f5:3 d5:2 | -:2 d5:2 e5:2 f5:2 d5:4 -:4 | c#5:2 c#5:2 e5:2 c#5:2 a5:3 g5:3 e5:2 | f5:2 e5:2 d5:2 a4:2 d5:4 -:4 | bb4:2 d5:2 g5:2 bb5:2 a5:3 g5:3 d5:2 | f5:3 e5:3 d5:2 a4:4 -:4 | c#5:2 e5:2 g5:2 a5:2 bb5:2 a5:2 g5:2 e5:2 | d5:4 a4:2 f4:2 d4:4 -:4"]]},
 C:{ac:'F Dm Gm C7 F Dm Gm,C7 F',m:[['sanfona',.34,1,'c5:2 a4:2 f4:2 a4:2 c5:2 f5:2 e5:2 d5:2 | a4:2 d5:2 f5:2 e5:2 d5:4 -:4 | bb4:2 g4:2 d5:2 bb4:2 g5:2 f5:2 d5:2 bb4:2 | c5:2 e5:2 g5:2 bb5:2 g5:4 -:4 | a5:2 f5:2 c5:2 f5:2 a5:2 g5:2 f5:2 e5:2 | d5:2 f5:2 a5:2 f5:2 d5:4 -:4 | g5:2 d5:2 bb4:2 d5:2 e5:2 g5:2 bb5:2 g5:2 | f5:4 -:2 f5:2 f5:2 -:6'],['metais',.18,1,"-:16 | -:8 a4:2 a4:2 a4:4 | -:16 | -:8 bb4:2 bb4:2 bb4:4 | -:16 | -:8 a4:2 a4:2 a4:4 | -:16 | a4:4 -:2 a4:2 a4:2 -:6",{pan:-.3}]]}});
