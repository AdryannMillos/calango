/* ---------- a lente: a placa de vídeo passa por cima do quadro pronto e põe brilho macio, cor do lugar, calor que treme,
   água que ondula, anel de pancada e um contorno mais nítido na tela cheia. Sem placa, ou se ficar lento, o jogo segue sem ela ---------- */
const LENTE={quer:true,on:false,lento:0,ondas:[],dano:0,luzD:0};
/* anel que se abre a partir de um ponto do mundo */
const abala=(x,y,f=1)=>{if(!MOLE){LENTE.ondas.push({x,y,f,t:0});if(LENTE.ondas.length>3)LENTE.ondas.shift()}};
/* corte = o que já conta como claro; brilho = quanto a luz escorre; g = ganho por cor; s = cor que entra na sombra; sat; calor */
const LENTE_DE={dourada:[.82,.42,[1.04,1,.95],[.012,.004,.012],1.08,.35],poente:[.78,.6,[1.05,.99,.95],[.014,.002,.016],1.08,.2],aurora:[.82,.45,[1.03,1,.98],[.01,.004,.014],1.07,0],branca:[.88,.5,[1.03,1.005,.96],[.012,.008,.004],1.02,.7],vazante:[.84,.5,[1.02,1.01,.96],[.006,.01,.006],1.05,.15],
 luar:[.68,.46,[.98,1,1.06],[.002,.004,.018],1.08,0],noite:[.64,.52,[1.03,.98,1.05],[.01,0,.016],1.1,0],mata:[.82,.55,[.99,1.03,.97],[0,.01,.006],1.07,0],inverno:[.84,.5,[1,1.01,.97],[.004,.01,.006],1.09,0],subida:[.82,.48,[1.02,1,.98],[.008,.005,.01],1.08,.1],encanto:[.55,.8,[.95,1.03,1.02],[0,.012,.012],1.1,0],gruta:[.5,.85,[1,1.01,1.02],[0,.004,.008],1.08,0],azul:[.5,.95,[.97,1.02,1.06],[0,.006,.014],1.1,0],ocre:[.52,.85,[1.05,1,.95],[.01,.003,.002],1.08,0],barragem:[.5,.8,[.98,1.02,1.02],[0,.004,.006],1.04,0],casarao:[.5,.9,[1.04,.98,1.03],[.008,0,.01],1.1,0],forno:[.55,.9,[1.06,.99,.93],[.012,.003,0],1.1,1]};
const GL_VERT='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const GL_CLARO='precision mediump float;varying vec2 v;uniform sampler2D s;uniform vec2 px;uniform float corte;void main(){vec3 c=texture2D(s,v+px*vec2(-1.,-1.)).rgb+texture2D(s,v+px*vec2(1.,-1.)).rgb+texture2D(s,v+px*vec2(-1.,1.)).rgb+texture2D(s,v+px).rgb;c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(corte,corte+.34,l),1.);}';
const GL_BORRA='precision mediump float;varying vec2 v;uniform sampler2D s;uniform vec2 px;void main(){vec3 c=texture2D(s,v).rgb*.227+(texture2D(s,v+px*1.385).rgb+texture2D(s,v-px*1.385).rgb)*.316+(texture2D(s,v+px*3.231).rgb+texture2D(s,v-px*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}';
const GL_FINAL=`precision highp float;varying vec2 v;uniform sampler2D s,b1,b2;uniform vec2 px;uniform float t,calor,brilho,sat,dano,morre,nitido,mole;uniform vec3 ganho,sombra;uniform vec4 onda[3],agua[4];
float ruido(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
 vec2 u=v,q=vec2(v.x,1.-v.y);
 if(mole<.5){
  for(int i=0;i<4;i++){vec4 a=agua[i];float d=step(a.x,q.x)*step(q.x,a.z)*smoothstep(a.y,a.y+.03,q.y)*step(q.y,a.w);u.x+=d*(sin(q.y*62.+t*.055)*.0011+sin(q.y*23.-t*.031+q.x*9.)*.0013);u.y+=d*sin(q.x*31.+t*.041)*.0012;}
  u.x+=calor*(sin(q.y*118.-t*.16)+sin(q.y*57.-t*.11+q.x*12.))*.00042*smoothstep(.25,1.,q.y);
  for(int i=0;i<3;i++){vec4 o=onda[i];if(o.w>0.){vec2 d=(q-o.xy)*vec2(1.7778,1.);float r=length(d),e=r-o.z;float k=o.w*exp(-e*e*900.);u-=vec2(d.x/1.7778,-d.y)/max(r,.001)*k*.02;}}
 }
 vec3 c=texture2D(s,u).rgb,n=texture2D(s,u+vec2(0.,px.y)).rgb,b=texture2D(s,u-vec2(0.,px.y)).rgb,l=texture2D(s,u-vec2(px.x,0.)).rgb,e=texture2D(s,u+vec2(px.x,0.)).rgb;
 vec3 mn=min(c,min(min(n,b),min(l,e))),mx=max(c,max(max(n,b),max(l,e)));c=clamp(c+(c*4.-n-b-l-e)*nitido,mn,mx);
 if(dano>0.){vec2 k=(v-.5)*dano*.012;c.r=mix(c.r,texture2D(s,u+k).r,.8);c.b=mix(c.b,texture2D(s,u-k).b,.8);}
 c+=(texture2D(b1,u).rgb*.55+texture2D(b2,u).rgb*.75)*brilho;
 c=c*ganho+sombra*(1.-c);float y=dot(c,vec3(.299,.587,.114));c=mix(vec3(y),c,sat);c=mix(c,c*c*(3.-2.*c),.16);
 float bo=smoothstep(.34,.78,length((v-.5)*vec2(1.12,1.)));c=mix(c,vec3(.42,.03,.03)*(.35+y),bo*morre);
 gl_FragColor=vec4(c+(ruido(v*vec2(911.,577.)+fract(t*.013))-.5)*.014,1.);}`;
function montaLente(){
 if(LENTE.gl||!LENTE.quer)return;
 try{
  const v=document.createElement('canvas');v.id='vidro';v.setAttribute('aria-hidden','true');v.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;display:none';
  const gl=v.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'});if(!gl)return;
  const faz=(tipo,f)=>{const s=gl.createShader(tipo);gl.shaderSource(s,f);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s)||'lente');return s},vs=faz(gl.VERTEX_SHADER,GL_VERT);
  const prog=f=>{const p=gl.createProgram();gl.attachShader(p,vs);gl.attachShader(p,faz(gl.FRAGMENT_SHADER,f));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error('lente');const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name;u[k.replace('[0]','')]=gl.getUniformLocation(p,k)}return{p,u}};
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
  const tex=(w,h)=>{const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);if(w)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);return x},
   alvo=(w,h)=>{const x=tex(w,h),f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,x,0);return{x,f,w,h}};
  Object.assign(LENTE,{gl,v,claro:prog(GL_CLARO),borra:prog(GL_BORRA),final:prog(GL_FINAL),src:tex(),a:alvo(320,180),b:alvo(320,180),c:alvo(128,72),d:alvo(128,72)});
  v.addEventListener('webglcontextlost',e=>{e.preventDefault();LENTE.on=false;LENTE.quer=false;v.style.display='none'});
  cv.after(v);LENTE.on=true;v.style.display='block';
 }catch(e){LENTE.on=false;LENTE.quer=false}
}
function ligaLente(on){LENTE.quer=on;if(on){if(!LENTE.gl)montaLente();else{LENTE.on=true;LENTE.v.style.display='block'}}else if(LENTE.v){LENTE.on=false;LENTE.v.style.display='none'}}
/* passa o quadro pronto pela lente. lx,ly = canto da câmera na sala */
function passaLente(a){
 const L=LENTE,gl=L.gl;if(!L.on)return;const cl=cur.clima,[corte,brilho,ganho,sombra,sat,calor]=LENTE_DE[cl]||LENTE_DE.gruta,v=L.v;
 if(quadro%20===0||!v.width0){const w=Math.min(1920,Math.max(VW,Math.round(v.clientWidth*Math.min(2,devicePixelRatio||1))||cv.width)),h=Math.round(w*9/16);if(v.width!==w){v.width=w;v.height=h}v.width0=1}
 const usa=({p,u},al,w,h)=>{gl.useProgram(p);gl.bindFramebuffer(gl.FRAMEBUFFER,al);gl.viewport(0,0,w,h);return u},poe=(x,n,q)=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,x);if(q)gl.uniform1i(q,n)},risca=()=>gl.drawArrays(gl.TRIANGLES,0,3);
 poe(L.src,0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cv);
 let u=usa(L.claro,L.a.f,320,180);poe(L.src,0,u.s);gl.uniform2f(u.px,1/640,1/360);gl.uniform1f(u.corte,estado==='titulo'?corte+.06:corte);risca();
 const bo=(de,para,x,y)=>{u=usa(L.borra,para.f,para.w,para.h);poe(de.x,0,u.s);gl.uniform2f(u.px,x,y);risca()};
 bo(L.a,L.b,1.3/320,0);bo(L.b,L.a,0,1.3/180);bo(L.a,L.d,1.2/128,0);bo(L.d,L.c,0,1.2/72);bo(L.c,L.d,2.6/128,0);bo(L.d,L.c,0,2.6/72);
 u=usa(L.final,null,v.width,v.height);poe(L.src,0,u.s);poe(L.a.x,1,u.b1);poe(L.c.x,2,u.b2);
 gl.uniform2f(u.px,1/cv.width,1/cv.height);gl.uniform1f(u.t,quadro%36000);gl.uniform1f(u.calor,MOLE?0:calor);gl.uniform1f(u.brilho,brilho);gl.uniform1f(u.sat,sat);gl.uniform3fv(u.ganho,ganho);gl.uniform3fv(u.sombra,sombra);gl.uniform1f(u.nitido,v.width>cv.width*1.1?.2:.12);gl.uniform1f(u.mole,MOLE?1:0);
 L.dano=p.knock>8?1:L.dano*.86;if(L.dano<.02)L.dano=0;L.luzD+=((p.hp===1&&estado==='jogo'?1:0)-L.luzD)*.05;gl.uniform1f(u.dano,MOLE?0:L.dano);gl.uniform1f(u.morre,L.luzD*(.42+(MOLE?0:.16*Math.sin(quadro*.09))));
 const cx=mistura(camAX,camX,a),cy=mistura(camAY,camY,a),r=cur,ag=new Float32Array(16).fill(-1),on=new Float32Array(12);let n=0;
 for(const w of r.agua?lencois(r):[]){if(n>3)break;const X=(w.x0+r.x*T-cx)/VW,Y=(w.y0+r.y*T-cy)/VH,Z=(w.x1+r.x*T-cx)/VW,W=(w.y1+r.y*T-cy)/VH;if(Z<0||X>1||W<0||Y>1)continue;ag.set([X,Y,Z,W],n++*4)}
 if(!n)ag.fill(-2);gl.uniform4fv(u.agua,ag);
 L.ondas=L.ondas.filter(o=>o.t++<34);L.ondas.forEach((o,i)=>{const k=o.t/34;on.set([(o.x-cx)/VW,(o.y-cy)/VH,Math.sqrt(k)*.62*Math.min(1.3,o.f),(1-k)*o.f],i*4)});gl.uniform4fv(u.onda,on);
 risca();
}
/* se os quadros atrasarem de verdade por uns três segundos, a lente se apaga sozinha */
function vigiaLente(dt){if(!LENTE.on)return;LENTE.lento=dt>26&&dt<90?LENTE.lento+1:Math.max(0,LENTE.lento-2);if(LENTE.lento>150){ligaLente(false);LENTE.lento=0}}
