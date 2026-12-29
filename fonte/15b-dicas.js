/* ---------- o nome certo de cada comando nas dicas: teclado, celular ou controle ---------- */
/* nos textos do jogo, {pular} vira a etiqueta do botão e {aperte pular} vira a ordem inteira, do jeito de quem está jogando agora */
let noControle=false,msgCru='',dicaAgora=''; // noControle: a pessoa está jogando com um controle de videogame
const NO_TECLADO={cima:'↑',baixo:'↓',lados:'← →',pular:'Espaço',bater:'X',curar:'V',fechar:'C',fogo:'F',conversa:'↑',mapa:'M',caixa:'I',caderno:'Esc'},
 NO_TOQUE={cima:'▲',baixo:'▼',lados:'◀ ▶',pular:'Pular',bater:'Bater',curar:'Beber',fechar:'Caixa',fogo:'Fogos',conversa:'▲',mapa:'Mapa',caixa:'Mapa',caderno:'Mapa'};
/* no controle, além dos comandos, valem {ok}, {volta} e {#4}, que é o botão daquele lugar */
function etiquetaDe(a){
 if(!noControle)return{t:(TOQUE?NO_TOQUE:NO_TECLADO)[a]??a};
 const seta={cima:'↑',baixo:'↓',lados:'← →'}[a];if(seta)return{t:seta};
 return{b:a[0]==='#'?+a.slice(1):papelDosBotoes()[a]??BOTOES[a==='caixa'?'caderno':a][0]};
}
function pedacosDe(t){
 const l=[],dedo=TOQUE&&!noControle;
 t.split(/\{([^}]+)\}/).forEach((s,i)=>{
  if(!(i&1)){if(s)l.push(s);return}
  const[,ordem,a]=/^(aperte |Aperte )?(.+)$/.exec(s);if(ordem)l.push(!dedo?ordem:ordem[0]==='A'?'Toque em ':'toque em ');
  l.push(etiquetaDe(a));if(ordem&&a==='caixa'&&(dedo||noControle))l.push(dedo?' e escolha Caixa':' e vá até Caixa');
 });
 return l;
}
/* escreve o texto dentro de e, com as etiquetas desenhadas */
function poeDica(e,t){
 e.textContent='';for(const q of pedacosDe(t)){e.append(typeof q==='string'?q:q.t?el('kbd','',q.t):botaoDesenhado(q.b))}
 return e;
}
/* os símbolos são desenhados aqui, porque a letra de cada aparelho faz um de um tamanho. O nome continua lá, para quem ouve a tela */
const FORMAS={'✕':'M2 2L10 10M10 2L2 10','○':'M6 1.3A4.7 4.7 0 1 0 6.01 1.3Z','□':'M1.9 1.9H10.1V10.1H1.9Z','△':'M6 1.5L10.9 10H1.1Z'};
function desenhaNome(e,n){
 if(!FORMAS[n]){e.append(n);return e}
 const s=(q,a)=>{const x=document.createElementNS('http://www.w3.org/2000/svg',q);for(const k in a)x.setAttribute(k,a[k]);return x},v=s('svg',{viewBox:'0 0 12 12','aria-hidden':'true',class:'forma'});v.append(s('path',{d:FORMAS[n]}));e.append(v,el('span','so-leitor',n));return e;
}
const botaoDesenhado=i=>{const k=desenhaNome(el('kbd','bt'),nomeBotao(i));k.style.color=corBotao(i);return k};
/* mudou o jeito de jogar, ou o nome de um botão: o que já está escrito na tela muda junto */
function refazDicas(){
 const r=document.documentElement,papel=papelDosBotoes();
 for(const[k,i]of Object.entries(papel)){r.style.setProperty('--b-'+k,JSON.stringify(nomeBotao(i)));r.style.setProperty('--c-'+k,corBotao(i)||'#f6e7cf')}
 if(msgT>0&&msgCru)poeDica($('msg'),msgCru);if(conv)poeSegue();dicaAgora=null;
 const l=document.querySelector('.teclas.controle');if(l){l.textContent='';for(const[t,c]of LEGENDA_CONTROLE())l.append(poeDica(el('li',c||''),t))}
 if(pausado)refazFolha();
}
const poeSegue=()=>poeDica($('segue'),noControle?'{ok} para continuar':TOQUE?'Toque para continuar':'{conversa} ou clique para continuar');
/* a classe esconde o que ele ainda não aprendeu, como na legenda do teclado (casca-oficina.html) */
const LEGENDA_CONTROLE=()=>[['{lados} andar'],['{pular} pular'],['{bater} bater (com {cima} ou {baixo} muda a direção)'],['parado, {curar} beber água e se curar'],['{fechar} fechar a caixa e deslizar','so-caixa'],['{fogo} soltar fogo','so-fogo so-busca'],['{fogo} soltar fogo (com {cima} ou {baixo} muda o tipo)','so-fogos'],['{conversa} conversar, ler, deitar'],['{baixo} + {pular} descer da prateleira'],['{mapa} mapa'],['{caderno} caderno']];
