/* ---------- o menu da capa: continuar, novo jogo, ajustes e créditos ---------- */
/* tem sempre um item escolhido, com cara de rótulo de caixa de fósforo. Seta, mouse, dedo e controle mexem na mesma marca */
let escolhido=null;
const itensDoMenu=()=>[...$($('certeza').hidden?'menu':'certeza').querySelectorAll('button')].filter(b=>!b.hidden);
function escolheItem(b,quieto){
 if(!b)return;if(b!==escolhido&&!quieto)som('letra');
 escolhido?.classList.remove('sel');escolhido=b;b.classList.add('sel');if(document.activeElement!==b)b.focus({preventScroll:true});
}
function andaMenu(d){const l=itensDoMenu();escolheItem(l[(l.indexOf(escolhido)+d+l.length)%l.length])}
/* novo jogo com partida guardada: pergunta antes, e a resposta que não apaga nada já vem escolhida */
function perguntaCerteza(v){$('menu').hidden=v;$('certeza').hidden=!v;escolheItem($(v?'fica':'denovo'),1)}
function voltaMenu(){if($('certeza').hidden)return;som('letra');perguntaCerteza(false)}
/* com partida guardada, o primeiro item continua dela e diz onde ela parou */
function preparaMenu(tem){
 $('jogar').textContent=tem?'Continuar':'Novo jogo';$('denovo').hidden=$('guardada').hidden=!tem;
 $('guardada').textContent=SALA[redes[cp].sala].nome+(jogado>=3600?' · '+tempoDito():'');
}
function abreMenu(){
 // o menu fica do lado em que ele não está: numa rede encostada na parede da esquerda, vai para a direita
 $('abre').classList.toggle('na-direita',(p.x+p.w/2-camX)/VW<.36);
 $('abre').hidden=false;$('jogo').classList.add('capa');escolheItem($('jogar'),1);
}
function fechaMenu(){$('abre').hidden=true;$('jogo').classList.remove('capa')}
/* devolve verdadeiro se usou a tecla. Uma tecla que já vinha apertada de antes não escolhe nada */
function teclaMenu(e,segurando){
 const k=e.code,d={ArrowUp:-1,KeyW:-1,ArrowLeft:-1,KeyA:-1,ArrowDown:1,KeyS:1,ArrowRight:1,KeyD:1}[k],usa=/^(Enter|Space|Key[ZXJ])$/.test(k);
 if(noBotao(e)&&!d)return false;
 if($('abre').hidden)return !!d||usa;
 if(d)andaMenu(d);else if(usa){if(!segurando)escolhido?.click()}else if(k==='Escape'||k==='KeyC'){if(!segurando)voltaMenu()}else return false;
 return true;
}
for(const b of document.querySelectorAll('#abre button')){
 b.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&b!==escolhido)escolheItem(b)});
 b.addEventListener('focus',()=>escolheItem(b,true));
}
$('jogar').addEventListener('click',()=>comeca());
$('denovo').addEventListener('click',()=>{som('letra');perguntaCerteza(true)});
$('fica').addEventListener('click',voltaMenu);
$('apaga').addEventListener('click',()=>{if(estado!=='titulo'||$('abre').hidden)return;comeca(1);zera();comecoDoComeco()});
$('vai-ajustes').addEventListener('click',()=>abreCaderno('ajustes'));
$('vai-creditos').addEventListener('click',()=>abreCaderno('creditos'));
