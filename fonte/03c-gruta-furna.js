/* ===== as subáreas novas: Gruta do Chocalho ===== */
sala('g1','gruta','Salão dos Morcegos',0,0,46,28,'gruta',[[0,26],[12,26],[20,25.4],[34,26],[46,26]],
 'd:8,4 #0,0,46,2 #40,12,6,3 #44,2,2,6 e:8,4 #0,12,7,3 #0,2,2,6 =34,14,4 =28,12,4 =22,10,4 =16,12,4 =9,11,4 #18,2,3,4 #30,2,3,5 b:21,4 #19,25,2,3 #25,25,2,3 =21,27,2 =38,18,4 =31,20,4 #34,23,6,3 .34,25,1,1 .35,24,4,2 =12,17,4 =6,20,4 =13,23,3 #3,18,2,8 =1,22,2 =1,24,2 =27,17,3 #43,19,3,7 f43,22,3,4',{
 ouro2:'2,26', ouro:'23,10 14,17 32,20 40,18',cofres:'37,26',bichos:'mor 24,5|mor 12,6|mor 35,7|mor 28,14|sap 31 28-33|ara 16,14',
 placas:[[42,'Boca da gruta, para a direita.',12],[29,'Fenda do Embuá, buraco abaixo. Escuro que nem breu.']],deco:'cogumelo 10|cogumelo 37,23|teia 3,17|casulo 9,2|casulo 26,2'});
sala('g2','gruta','Fenda do Embuá',0,0,26,46,'gruta',[[0,44],[26,44]],
 'c:10,4 #0,0,26,2 =10,2,2 =14,5,3 #0,8,9,2 =11,8,4 #17,10,9,2 =12,11,4 #0,15,10,2 =13,14,3 =12,17,3 #16,19,10,2 =11,20,4 #0,23,9,2 =11,26,4 #15,28,11,2 =10,29,4 d:31,4 #19,35,7,2 =10,32,3 #0,32,8,2 =14,35,3 #0,38,6,2 =10,38,4 =16,41,4 b:9,4 #7,44,2,2 #13,44,2,2 =9,45,2',{
 escuro:1,ouro:'4,8 22,10 5,15 21,19 3,23 21,28 4,32',caudas:'2,38',cofres:'24,44',bichos:'emb 5 1-8|emb 21 17-25|emb 20 16-25|ara 17,33|emb 4 1-7',
 placas:[[21,'Cisterna velha, para a direita.',35]],deco:'cogumelo 3,8|cogumelo 23,19|cogumelo 2,32|cogumelo 20|teia 20,3|casulo 24,2'});
sala('g3','gruta','Cisterna Velha',0,0,46,22,'gruta',[[0,20],[46,20]],
 'e:8,4 #0,0,46,2 #0,12,8,10 d:8,4 #39,12,7,10 #14,13,4,9 #24,12,3,10 #32,14,3,8 =19,10,3 =28,9,3 #11,2,3,3 #28,2,4,3 =35,7,3 =3,8,3',{
 agua:'8,14,6,6 18,14,6,6 27,14.4,5,6 35,14.4,4,6',ouro:'20,10 29,9 11,18 21,18 29,18',cofres:'36,7 37,19',bichos:'sap 16 14-17|mor 21,4|pit 21 19-23|pit 30 28-31|mor 34,5',
 placas:[[41,'Rio escondido, para a direita.',12]],recados:[[4.5,'Caiação velha','“Cisterna do povo da Vila. Encheu pela última vez no inverno do ano da Retirada.”',12]],deco:'balde 6,12|valvula 41.5,12|cogumelo 25,12'});
sala('g4','gruta','Covil da Caranguejeira',0,0,42,20,'gruta',[[0,17],[42,17]],
 'c:3,4 #0,0,42,2 =3,2,2 =5,5,3 =2,8,3 =5,11,3 =2,14,3 P9,2,1,15 P35,2,1,15 #8,2,1,10 #36,2,1,10 d:13,4 #40,2,2,11',{chefe:'aranha',deco:'teia 16,8|teia 28,7|casulo 14,2|casulo 21,2|casulo 30,2|cogumelo 38'});
sala('g5','gruta','Sumidouro',0,0,28,44,'gruta',[[0,42],[28,42]],
 'c:18,4 #0,0,28,2 e:5,4 #0,9,7,2 =18,2,2 =14,5,4 =9,8,4 #20,7,8,3 #0,14,5,3 #22,16,6,3 =8,12,3 =16,13,4 #0,22,8,3 #18,25,10,3 #6,31,8,3 #20,34,8,3 b:10,4 #8,42,2,2 #14,42,2,2',{
 ouro2:'26,24', agua:'1,11,4,3 5,11,17,31 22,11,5,5 22,19,5,6 1,17,4,5 1,25,5,17 22,28,5,6 22,37,5,5 10,41.9,4,2.1',ouro:'24,16 3,22 23,25 9,31 24,34 3,40',caudas:'2,30',lascas:'25,41',cofres:'25,7',bichos:'pit 14 8-20|pit 10,31 7-13|mor 11,3|pit 16 14-19',
 placas:[[3,'Covil, para a esquerda.',9]],recados:[[24.5,'Marca de unha na pedra','“Descemos sete. A água cantava. Subiu um só, e subiu calado.”',7]]});
sala('g6','gruta','Sala dos Chocalhos',0,0,26,15,'gruta',[[0,12],[26,12]],
 'd:8,4 #0,0,26,2 #24,2,2,6 #0,2,2,10 =10,8,6 =4,5,4',{ouro2:'5,5',rede:20,ouro:'13,8',npc:[['zeca',8]],deco:'chocalho 6,2 1.4|chocalho 9,2 1|chocalho 12,2 1.8|chocalho 15,2 1.1|chocalho 18,2 1.5|cogumelo 3'});

/* ===== Furna das Pinturas ===== */
sala('p1','furna','Corredor dos Veados',0,0,56,18,'ocre',[[0,15],[16,14.8],[24,15],[40,14.7],[56,15]],
 'e:11,4 d:11,4 #0,0,56,2 #0,2,2,9 #54,2,2,9 #14,11,4,4 #22,2,5,5 =19,8,4 =28,10,4 #34,9,5,6 =40,7,4 =46,10,4 #42,2,4,3 b:47,4 #45,15,2,3 #51,15,2,3 =47,17,2 ^28,14,5 =8,11,4 =3,8,4',{
 ouro:'5,8 21,8 36,9 42,7',cofres:'53,15',bichos:'pal 9 4-13|ema 41 40-46|pal 24 19-27|mao 30,6',
 placas:[[53,'Salão das pinturas, para a direita. Salão do Eco, buraco abaixo.']],pinturas:'1 11,6 1|3 31,6 1.1|1 47,5 1',deco:'cuias 16,11|fogueira 4'});
sala('p2','furna','Salão do Eco',0,0,44,28,'ocre',[[0,25],[44,25]],
 'c:6,4 #0,0,44,2 =6,2,2 =9,5,4 =4,8,4 #0,11,8,3 =10,12,4 #14,10,4,3 =20,13,4 #26,10,5,3 =33,8,4 #38,6,6,3 =33,14,4 #37,17,7,3 =24,18,4 =15,17,4 #0,18,6,3 =8,21,4 d:21,4 #42,20,2,1 ^18,24,8 =20,21,4 =29,15,3 =12,23,2 =8,15,3',{
 ouro:'16,10 28,10 40,6 25,18 39,17',tesouros:[['bomba',40,17]],caudas:'2,18',cofres:'42,6',bichos:'mao 22,6|pal 28 26-30|pal 32 28-36|ema 10 3-16|mao 12,15',
 placas:[[36,'Poço das Vozes, para a direita.']],recados:[[3,'Pedra que responde','Você fala baixinho. A pedra devolve, com sete anos de atraso: “…me espera…”',11]],pinturas:'5 28,17 1.6|0 8,16 1',deco:'cuias 35|fogueira 5'});
sala('p3','furna','Poço das Vozes',0,0,26,36,'ocre',[[0,33],[26,33]],
 'e:29,4 #0,0,26,2 #0,2,2,27 =6,30,4 =11,27,4 #17,25,9,3 =12,22,3 #2,20,8,3 =12,17,3 #17,15,9,3 =10,13,4 #2,10,7,3 =11,8,4 d:5,4 #17,9,9,3 =4,6,3 #24,12,2,3 #24,2,2,3 f0,16,2,4',{
 vento:'13,17.5,3,4.5',ouro:'21,25 5,20 21,15 4,10 5,6',lascas:'22,32.9',cofres:'3,20 23,15',bichos:'mao 5,16|mao 20,11|pal 20 17-24|ema 5 2-9|mao 20,20',
 placas:[[21,'Ateliê dos antigos, para a direita.',9]],pinturas:'2 14,5 1|4 6,14 1|0 20,29 1.1'});
sala('q1','furna','Ateliê dos Antigos',0,0,40,22,'ocre',[[0,19],[40,19]],
 'c:16,4 #0,0,40,2 =16,2,2 =13,5,4 =18,8,4 =12,11,4 =18,14,4 e:15,4 d:15,4 #0,2,2,13 #38,2,2,13 #26,10,8,3 =34,14,4 #2,9,7,3 #2,6,5,1 #6,7,1,1 =8,14,3 =29,6,4',{
 rede:23,ouro:'29,10 5,9 30,6',caudas:'31,6',cofres:'4,9',bichos:'pal 32 26-37|pal 7 3-11|mao 22,4',npc:[['pintora',28.5]],
 pinturas:'0 7,14 1|1 20,17 .9|5 30,15 1.2|4 34,8 1',deco:'cuias 12|cuias 26|fogueira 30.5'});
sala('q2','furna','Primeira Pintura',0,0,30,16,'ocre',[[0,13],[30,13]],
 'e:9,4 #0,0,30,2 #0,2,2,7 #28,2,2,11 =7,9,3 =20,9,3',{
 cofres:'26,13', ouro:'8,9',recados:[[15,'A primeira pintura','Um caminhão cheio de calango sem cauda. Na beira da estrada, uma menina com uma quartinha na mão. Embaixo de tudo, um nó de cauda agarrado na água.\nA tinta ainda está fresca.']],tesouros:[['rot-corisco',21.5,9]],pinturas:'6 15,8 2.2',deco:'cuias 11|cuias 19|vela 13|vela 17'});
