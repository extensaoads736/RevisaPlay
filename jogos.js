/* RevisaPlay · jogos. Cada jogo recebe o elemento onde deve ser desenhado. */
window.JOGOS={};
const sg=v=>v<0?'−':'+';

/* ═════════ 1. VOO TRIGONOMÉTRICO (seno e cosseno) ═════════ */
JOGOS['seno-cosseno']=root=>{
const SL='seno-cosseno',V=100,P0=[50,252],W=520,H=300,KS=1.7,R=Math.PI/180,n=RP.num;
const M=[{t:'vy',v:50},{t:'vx',v:50},{t:'vy',v:60},{t:'vx',v:80},{t:'vy',v:90,c:1},{t:'vx',v:30,c:1}];
M.forEach(m=>{m.ang=(m.t==='vy'?Math.asin(m.v/V):Math.acos(m.v/V))/R;const a=m.ang*R;m.D=Math.min(400,200/Math.sin(a),430/Math.cos(a))});
let i,xp,tent,ang,fase,reveal,voo,ac;
root.innerHTML='<div class="jg"><div class="main" id="gm"></div><div class="side" id="gs"></div></div>';
const gm=$('gm'),gs=$('gs');
const msg=(t,h)=>{const e=$('gMsg');if(e){e.className='msg '+t;e.innerHTML=h}};
function cena(){const a=ang*R,c=Math.cos(a),s=Math.sin(a),m=M[i],ma=m.ang*R;
let g=`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Avião no ar com o triângulo do seno e do cosseno"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe3ff"/><stop offset="1" stop-color="#f6f2ff"/></linearGradient></defs><rect width="${W}" height="${H}" rx="16" fill="url(#sky)"/><path d="M0 268H${W}V284Q${W} ${H} ${W-16} ${H}H16Q0 ${H} 0 284Z" fill="#8fd9b8"/>`;
const rx=P0[0]+m.D*Math.cos(ma),ry=P0[1]-m.D*Math.sin(ma);
g+=`<circle cx="${rx}" cy="${ry}" r="21" fill="none" stroke="${ac?'#2fbf8e':'#f5b301'}" stroke-width="7"/><circle cx="${rx}" cy="${ry}" r="4" fill="${ac?'#2fbf8e':'#f5b301'}"/>`;
if(voo==null){const ex=P0[0]+V*c*KS,ey=P0[1]-V*s*KS;
g+=`<line x1="${P0[0]}" y1="${P0[1]}" x2="${ex}" y2="${P0[1]}" stroke="#2fbf8e" stroke-width="5" stroke-linecap="round"/><line x1="${ex}" y1="${P0[1]}" x2="${ex}" y2="${ey}" stroke="#ff9f43" stroke-width="5" stroke-linecap="round"/><line x1="${P0[0]}" y1="${P0[1]}" x2="${ex}" y2="${ey}" stroke="#7157e8" stroke-width="2.5" stroke-dasharray="7 6"/>`;
g+=`<text x="${(P0[0]+ex)/2}" y="289" text-anchor="middle" font-size="13" font-weight="800" fill="#187655">vx · cosseno</text><text x="${ex+9}" y="${(P0[1]+ey)/2+4}" font-size="13" font-weight="800" fill="#b45309">vy · seno</text>`;
g+=`<path d="M${P0[0]+36} ${P0[1]} A36 36 0 0 0 ${P0[0]+36*c} ${P0[1]-36*s}" fill="none" stroke="#ff7a45" stroke-width="3"/><text x="${P0[0]+48*Math.cos(a/2)}" y="${P0[1]-48*Math.sin(a/2)+5}" font-size="16" font-weight="800" fill="#ff7a45">θ</text>`}
const px=voo==null?P0[0]:P0[0]+voo*c,py=voo==null?P0[1]:P0[1]-voo*s;
g+=`<g transform="translate(${px} ${py}) rotate(${-ang})"><path d="M-6 -3 L-18 -24 L-9 -24 L9 -3Z" fill="#a99af7"/><path d="M-6 3 L-18 22 L-9 22 L9 3Z" fill="#9b82ff"/><path d="M-26 -6 L-31 -17 L-22 -17 L-15 -6Z" fill="#59d6ad"/><path d="M-27 -6 L17 -6 Q31 0 17 6 L-27 6Z" fill="#7157e8"/><circle cx="12" cy="-1" r="2.6" fill="#fff"/></g></svg>`;
return g}
function pan(){const a=ang*R,c=Math.cos(a),s=Math.sin(a),m=M[i],ver=!m.c||reveal||fase==='feito';
gs.innerHTML=`<h3>📐 A MATEMÁTICA DO VOO</h3>
<div class="calc">Ângulo de subida: <b>θ = ${ang}°</b><br>Velocidade do avião (hipotenusa): <b>v = ${V} km/h</b></div>
<div class="calc"><b style="color:#187655">Horizontal → cosseno</b><br>vx = v · cos θ<br>vx = ${V} · ${ver?n(c,3):'?'} = <b>${ver?n(V*c,1):'?'} km/h</b></div>
<div class="calc"><b style="color:#b45309">Vertical → seno</b><br>vy = v · sen θ<br>vy = ${V} · ${ver?n(s,3):'?'} = <b>${ver?n(V*s,1):'?'} km/h</b></div>
<div class="calc">sen²θ + cos²θ = ${ver?`${n(s*s,2)} + ${n(c*c,2)} = 1`:'? + ? = 1'}</div>
<div class="calc">${ver?'':'🙈 Nesta missão os números ficam escondidos até a primeira decolagem. Use a fórmula e a calculadora.<br>'}Lembre: <b>cosseno</b> = cateto <u>adjacente</u> ÷ hipotenusa (o lado horizontal). <b>seno</b> = cateto <u>oposto</u> ÷ hipotenusa (o lado vertical).</div>`}
function draw(){$('gst').innerHTML=cena();pan()}
function set(v){if(!$('gAng')||fase!=='jogo')return;ang=Math.max(5,Math.min(85,Math.round(v)));$('gAng').value=ang;$('gAv').textContent=ang+'°';draw()}
function render(){const m=M[i];reveal=false;ac=false;voo=null;
gm.innerHTML=`<div class="hud"><span>Missão ${i+1} de ${M.length}</span><span>Tentativa ${Math.min(tent+1,3)} de 3</span><b>⚡ ${xp} XP</b></div>
<div class="mis">${m.t==='vy'?`Faça o avião <u>subir a ${m.v} km/h</u> (vy = ${m.v}). Qual deve ser o ângulo?`:`Faça o avião <u>avançar a ${m.v} km/h na horizontal</u> (vx = ${m.v}). Qual deve ser o ângulo?`}${m.c?'<br>🙈 Missão sem números no painel!':''}</div>
<div class="stage" id="gst"></div>
<div class="ctl"><label for="gAng">Ângulo</label><button class="btn s sm" id="gM" type="button" aria-label="Diminuir o ângulo">−</button><input type="range" id="gAng" min="5" max="85" step="1" value="${ang}"><button class="btn s sm" id="gP" type="button" aria-label="Aumentar o ângulo">+</button><b id="gAv" class="angv">${ang}°</b></div>
<div class="gbt"><button class="btn p" id="gGo" type="button">Decolar ✈</button><button class="btn s" id="gHint" type="button">💡 Dica</button><button class="btn s" id="gNext" type="button" style="display:none"></button></div>
<div class="msg info" id="gMsg" role="status">Mova o controle (ou use as setas ↑ ↓ do teclado), veja a conta ao lado e decole.</div>`;
$('gAng').oninput=e=>set(+e.target.value);$('gM').onclick=()=>set(ang-1);$('gP').onclick=()=>set(ang+1);$('gGo').onclick=go;$('gHint').onclick=hint;$('gNext').onclick=next;draw()}
function hint(){const m=M[i],f=m.t==='vy'?['vy','sen','sen⁻¹']:['vx','cos','cos⁻¹'];
msg('info',`${f[0]} = v · ${f[1]} θ → ${f[1]} θ = ${f[0]} ÷ v = ${m.v} ÷ ${V} = <b>${n(m.v/V)}</b>. Agora procure o ângulo cujo ${f[1]==='sen'?'seno':'cosseno'} vale ${n(m.v/V)} (tecla ${f[2]} da calculadora).`)}
function go(){if(fase!=='jogo'||voo!=null)return;tent++;reveal=true;const m=M[i],ok=Math.abs(ang-m.ang)<=2.5,a=ang*R;
const tEdge=Math.min((W+30-P0[0])/Math.cos(a),(P0[1]+30)/Math.sin(a)),T=ok?m.D:tEdge,t0=performance.now(),dur=1300;fase='voando';
(function f(t){const k=Math.min(1,Math.max(0,(t-t0)/dur));voo=T*k;draw();if(k<1)requestAnimationFrame(f);else aterrissou(ok)})(t0)}
function nextBtn(){$('gGo').disabled=true;const b=$('gNext');b.style.display='';b.textContent=i<M.length-1?'Próxima missão →':'Ver resultado →'}
function aterrissou(ok){const m=M[i],a=ang*R,got=m.t==='vy'?V*Math.sin(a):V*Math.cos(a),nome=m.t==='vy'?'sen':'cos';
if(ok){const g=[20,10,5][tent-1];xp+=g;fase='feito';ac=true;draw();msg('good',`✔ Anel atravessado! +${g} XP<br>${m.t}: ${m.v} = ${V} · ${nome} θ → ${nome} θ = ${n(m.v/V)} → θ ≈ ${n(m.ang,1)}°`);nextBtn()}
else if(tent>=3){fase='feito';voo=null;draw();msg('bad',`Acabaram as tentativas. A resposta era: ${nome} θ = ${m.v} ÷ ${V} = ${n(m.v/V)} → θ ≈ <b>${n(m.ang,1)}°</b>.`);nextBtn()}
else{const mais=m.t==='vy'?got<m.v:got>m.v;voo=null;fase='jogo';draw();
msg('bad',`Errou o anel. Você obteve ${m.t} ≈ ${n(got,0)} km/h, mas a missão pedia ${m.v} km/h. <b>${mais?'Aumente':'Diminua'} o ângulo</b>: ${m.t==='vy'?'quanto maior o ângulo, maior o seno (mais subida).':'quanto maior o ângulo, menor o cosseno (menos avanço horizontal).'}`)}}
function next(){i++;if(i>=M.length){RP.keys=null;RP.fim(gm,xp,120,SL,start);return}tent=0;ang=20;fase='jogo';render()}
function start(){i=0;xp=0;tent=0;ang=20;fase='jogo';render()}
RP.keys=e=>{if(!root.isConnected||!root.offsetParent||!$('gAng'))return;if(['INPUT','BUTTON'].includes(e.target.tagName))return;
if(e.key==='ArrowUp'||e.key==='ArrowRight'){e.preventDefault();set(ang+1)}else if(e.key==='ArrowDown'||e.key==='ArrowLeft'){e.preventDefault();set(ang-1)}else if(e.key==='Enter'){go()}};
start()};

/* ═════════ 2. LIGUE AS ESTRELAS (função do 1º grau) ═════════ */
JOGOS['funcao-afim']=root=>{
const SL='funcao-afim',n=RP.num;
const L=[
{fa:1,fb:null,p:[[2,5]],h:'Substitua o ponto (2, 5) em y = ax + b com a = 1: 5 = 1·2 + b → b = 3.'},
{fa:null,fb:-1,p:[[3,5]],h:'Substitua (3, 5) com b = −1: 5 = a·3 − 1 → 3a = 6 → a = 2.'},
{fa:null,fb:null,p:[[0,2],[2,6]],h:'O ponto (0, 2) já mostra que b = 2. Depois a = (6 − 2) ÷ (2 − 0) = 2.'},
{fa:null,fb:null,p:[[1,4],[3,0]],h:'a = (0 − 4) ÷ (3 − 1) = −2. Depois 4 = −2·1 + b → b = 6.'},
{fa:null,fb:null,p:[[2,2],[4,3]],h:'a = (3 − 2) ÷ (4 − 2) = 0,5. Depois 2 = 0,5·2 + b → b = 1.'},
{fa:null,fb:null,p:[[0,2],[4,0]],h:'O ponto (0, 2) dá b = 2. Depois a = (0 − 2) ÷ (4 − 0) = −0,5.'}];
let i,xp,tent,usouDica,a,b,fase;
root.innerHTML='<div class="jg"><div class="main" id="gm"></div><div class="side" id="gs"></div></div>';
const gm=$('gm'),gs=$('gs');
const msg=(t,h)=>{const e=$('gMsg');if(e){e.className='msg '+t;e.innerHTML=h}};
const ok=p=>Math.abs(a*p[0]+b-p[1])<0.05,todas=()=>L[i].p.every(ok);
const eq=()=>`y = ${a===1?'':a===-1?'−':n(a)}x ${sg(b)} ${n(Math.abs(b))}`;
function cena(){return RP.graf({w:420,h:300,xmin:-1,xmax:6,ymin:-2,ymax:8,alt:'Plano cartesiano com a reta e as estrelas',curves:[{f:x=>a*x+b}],pts:L[i].p.map(p=>({x:p[0],y:p[1],t:'star',color:ok(p)?'#2fbf8e':'#f5b301',l:`(${p[0]}, ${p[1]})`,dx:13,dy:-10}))})}
function pan(){gs.innerHTML=`<h3>📐 A MATEMÁTICA DA RETA</h3>
<div class="calc"><b>${eq()}</b><br>a = <b>${n(a)}</b> (coeficiente angular): ${a>0?'a reta <b>sobe</b> ↗':a<0?'a reta <b>desce</b> ↘':'reta <b>horizontal</b> (com a = 0 deixa de ser função do 1º grau)'}<br>b = <b>${n(b)}</b> (coeficiente linear): corta o eixo y em <b>(0, ${n(b)})</b></div>
<div class="calc">${a!==0?`Raiz: ax + b = 0 → x = −b ÷ a = <b>${n(-b/a)}</b>`:'Sem raiz (a = 0)'}<br>Quando x aumenta 1, y varia <b>${n(a)}</b>.</div>
<table class="tb"><tr><th>x</th>${[0,1,2,3].map(x=>`<td>${x}</td>`).join('')}</tr><tr><th>y</th>${[0,1,2,3].map(x=>`<td>${n(a*x+b)}</td>`).join('')}</tr></table>`}
function draw(){$('gst').innerHTML=cena();pan();$('va').textContent=n(a);$('vb').textContent=n(b)}
function render(){const l=L[i],livres=[l.fa===null?'a':'',l.fb===null?'b':''].filter(Boolean);
a=l.fa!==null?l.fa:1;b=l.fb!==null?l.fb:0;usouDica=false;
gm.innerHTML=`<div class="hud"><span>Nível ${i+1} de ${L.length}</span><b>⚡ ${xp} XP</b></div>
<div class="mis">Ajuste ${livres.join(' e ')} para a reta passar ${l.p.length>1?'por <u>todas as estrelas</u>':'pela <u>estrela</u>'}.${l.fa!==null?` (o a está fixo em ${l.fa})`:''}${l.fb!==null?` (o b está fixo em ${l.fb})`:''}</div>
<div class="stage" id="gst"></div>
<div class="ctl"><label for="sa">a</label><input type="range" id="sa" min="-3" max="3" step="0.5" value="${a}" ${l.fa!==null?'disabled':''}><b id="va" class="angv"></b></div>
<div class="ctl"><label for="sb">b</label><input type="range" id="sb" min="-4" max="8" step="1" value="${b}" ${l.fb!==null?'disabled':''}><b id="vb" class="angv"></b></div>
<div class="gbt"><button class="btn p" id="gOk" type="button">Confirmar ✔</button><button class="btn s" id="gHint" type="button">💡 Dica</button><button class="btn s" id="gNext" type="button" style="display:none"></button></div>
<div class="msg info" id="gMsg" role="status">As estrelas ficam verdes quando a reta passa por elas. Quando todas estiverem verdes, confirme.</div>`;
$('sa').oninput=e=>{if(fase==='jogo'){a=+e.target.value;draw()}};$('sb').oninput=e=>{if(fase==='jogo'){b=+e.target.value;draw()}};
$('gOk').onclick=conf;$('gHint').onclick=()=>{usouDica=true;msg('info','💡 '+L[i].h+' (usar a dica vale metade dos pontos)')};$('gNext').onclick=next;draw()}
function conf(){if(fase!=='jogo')return;tent++;
if(todas()){const base=[20,10,5][Math.min(tent,3)-1],g=usouDica?Math.floor(base/2):base;xp+=g;fase='feito';msg('good',`✔ A reta passa por ${L[i].p.length>1?'todas as estrelas':'a estrela'}! +${g} XP<br>A função é <b>${eq()}</b>.`);$('gOk').disabled=true;const bt=$('gNext');bt.style.display='';bt.textContent=i<L.length-1?'Próximo nível →':'Ver resultado →'}
else{msg('bad','Ainda não: '+L[i].p.filter(p=>!ok(p)).map(p=>`em x = ${p[0]} a reta vale y = ${n(a*p[0]+b)}, mas a estrela está em y = ${p[1]}`).join('; ')+'.')}}
function next(){i++;if(i>=L.length){RP.fim(gm,xp,120,SL,start);return}tent=0;fase='jogo';render()}
function start(){i=0;xp=0;tent=0;fase='jogo';render()}
start()};

/* ═════════ 3. ARREMESSO NA PARÁBOLA (função do 2º grau) ═════════ */
JOGOS['funcao-quadratica']=root=>{
const SL='funcao-quadratica',n=RP.num;
const L=[
{fx:{a:-1,c:0},p:[[3,3]],h:'Substitua (3, 3) em y = −x² + bx: 3 = −9 + 3b → 3b = 12 → b = 4.'},
{fx:{a:-1,c:2},p:[[4,6]],h:'Substitua (4, 6) em y = −x² + bx + 2: 6 = −16 + 4b + 2 → 4b = 20 → b = 5.'},
{fx:{b:4,c:0},p:[[2,6]],h:'Substitua (2, 6) em y = ax² + 4x: 6 = 4a + 8 → 4a = −2 → a = −0,5.'},
{fx:{c:0},p:[[2,3],[4,0]],h:'Dois pontos, duas equações: 4a + 2b = 3 e 16a + 4b = 0. Da segunda, b = −4a. Na primeira: 4a − 8a = 3 → a = −0,75 e b = 3.'},
{fx:{},p:[[0,1],[2,5],[4,1]],h:'O ponto (0, 1) dá c = 1. Depois 4a + 2b = 4 e 16a + 4b = 0 → b = −4a → a = −1 e b = 4.'}];
let i,xp,tent,usouDica,a,b,c,fase,bola;
root.innerHTML='<div class="jg"><div class="main" id="gm"></div><div class="side" id="gs"></div></div>';
const gm=$('gm'),gs=$('gs');
const msg=(t,h)=>{const e=$('gMsg');if(e){e.className='msg '+t;e.innerHTML=h}};
const f=x=>a*x*x+b*x+c,pass=p=>Math.abs(f(p[0])-p[1])<0.1,todas=()=>L[i].p.every(pass);
const eq=()=>`y = ${a===1?'':a===-1?'−':n(a)}x² ${sg(b)} ${n(Math.abs(b))}x ${sg(c)} ${n(Math.abs(c))}`;
function cena(){const cfg={w:420,h:300,xmin:-1,xmax:7,ymin:-2,ymax:9,alt:'Plano cartesiano com a parábola e as cestas',curves:[{f}],pts:L[i].p.map(p=>({x:p[0],y:p[1],t:'ring',color:pass(p)?'#2fbf8e':'#f5b301',l:`(${p[0]}, ${p[1]})`,dx:14,dy:-12}))};
if(bola!=null){const g=RP.gmap(cfg);cfg.extra=`<circle cx="${g.X(bola)}" cy="${g.Y(f(bola))}" r="9" fill="#ff7a45" stroke="#fff" stroke-width="2.5"/>`}
return RP.graf(cfg)}
function pan(){const D=b*b-4*a*c;let t=`<h3>📐 A MATEMÁTICA DA PARÁBOLA</h3><div class="calc"><b>${eq()}</b><br>`;
if(a===0)t+='Com a = 0 não existe parábola: a equação vira uma reta. Escolha a ≠ 0.</div>';
else{t+=`Concavidade: ${a>0?'para <b>cima</b> ∪ (a &gt; 0)':'para <b>baixo</b> ∩ (a &lt; 0)'}<br>Corta o eixo y em <b>(0, ${n(c)})</b></div>
<div class="calc">Δ = b² − 4ac = (${n(b)})² − 4·(${n(a)})·(${n(c)}) = <b>${n(D)}</b><br>${D>0?'Δ &gt; 0: duas raízes':D===0?'Δ = 0: uma raiz':'Δ &lt; 0: nenhuma raiz real'}${D>=0?`<br>Raízes: x = <b>${n((-b+Math.sqrt(D))/(2*a))}</b>${D>0?` e x = <b>${n((-b-Math.sqrt(D))/(2*a))}</b>`:''}`:''}</div>
<div class="calc">Vértice: x<sub>v</sub> = −b ÷ 2a = <b>${n(-b/(2*a))}</b><br>y<sub>v</sub> = −Δ ÷ 4a = <b>${n(-D/(4*a))}</b></div>`}
gs.innerHTML=t}
function draw(){$('gst').innerHTML=cena();pan();$('va').textContent=n(a);$('vb').textContent=n(b);$('vc').textContent=n(c)}
function render(){const l=L[i],fx=l.fx,livres=['a','b','c'].filter(k=>fx[k]===undefined);
a=fx.a!==undefined?fx.a:-1;b=fx.b!==undefined?fx.b:0;c=fx.c!==undefined?fx.c:0;usouDica=false;bola=null;
const sl=(k,mn,mx,st,v)=>`<div class="ctl"><label for="s${k}">${k}</label><input type="range" id="s${k}" min="${mn}" max="${mx}" step="${st}" value="${v}" ${fx[k]!==undefined?'disabled':''}><b id="v${k}" class="angv"></b></div>`;
gm.innerHTML=`<div class="hud"><span>Nível ${i+1} de ${L.length}</span><b>⚡ ${xp} XP</b></div>
<div class="mis">Escolha ${livres.join(', ').replace(/, ([^,]*)$/,' e $1')} para a bola passar ${l.p.length>1?'por <u>todas as cestas</u>':'pela <u>cesta</u>'}. ${Object.keys(fx).length?'Fixos: '+Object.keys(fx).map(k=>`${k} = ${n(fx[k])}`).join(', ')+'.':''}</div>
<div class="stage" id="gst"></div>${sl('a',-2,2,0.25,a)}${sl('b',-2,8,0.25,b)}${sl('c',-2,6,1,c)}
<div class="gbt"><button class="btn p" id="gOk" type="button">Lançar 🏀</button><button class="btn s" id="gHint" type="button">💡 Dica</button><button class="btn s" id="gNext" type="button" style="display:none"></button></div>
<div class="msg info" id="gMsg" role="status">As cestas ficam verdes quando a parábola passa por elas. Ajuste os coeficientes e lance a bola.</div>`;
['a','b','c'].forEach(k=>{$('s'+k).oninput=e=>{if(fase!=='jogo')return;const v=+e.target.value;if(k==='a')a=v;else if(k==='b')b=v;else c=v;draw()}});
$('gOk').onclick=lancar;$('gHint').onclick=()=>{usouDica=true;msg('info','💡 '+l.h+' (usar a dica vale metade dos pontos)')};$('gNext').onclick=next;draw()}
function lancar(){if(fase!=='jogo')return;if(a===0){msg('bad','Com a = 0 a equação vira uma reta. Escolha a ≠ 0 para formar uma parábola.');return}
tent++;fase='voando';let xe=7;for(let x=0;x<=7;x+=0.02){if(f(x)<-2){xe=x;break}}
const t0=performance.now(),dur=1500;(function st(t){const k=Math.min(1,Math.max(0,(t-t0)/dur));bola=xe*k;draw();if(k<1)requestAnimationFrame(st);else fimLance()})(t0)}
function fimLance(){bola=null;
if(todas()){const base=[20,10,5][Math.min(tent,3)-1],g=usouDica?Math.floor(base/2):base;xp+=g;fase='feito';draw();
const D=b*b-4*a*c;msg('good',`✔ Cesta! +${g} XP<br>A parábola é <b>${eq()}</b>, com vértice em (${n(-b/(2*a))}, ${n(-D/(4*a))}).`);$('gOk').disabled=true;const bt=$('gNext');bt.style.display='';bt.textContent=i<L.length-1?'Próximo nível →':'Ver resultado →'}
else{fase='jogo';draw();msg('bad','A bola errou: '+L[i].p.filter(p=>!pass(p)).map(p=>`em x = ${p[0]} a parábola está em y = ${n(f(p[0]))}, mas a cesta está em y = ${p[1]}`).join('; ')+'. Ajuste e tente de novo.')}}
function next(){i++;if(i>=L.length){RP.fim(gm,xp,100,SL,start);return}tent=0;fase='jogo';render()}
function start(){i=0;xp=0;tent=0;fase='jogo';render()}
start()};

/* ═════════ 4. URNA DA SORTE (probabilidade) ═════════ */
JOGOS['probabilidade']=root=>{
const SL='probabilidade',N=8,n=RP.num,rnd=RP.rnd,COR=[['vermelha','vermelhas','#ef4f6a'],['azul','azuis','#4f7cf0'],['verde','verdes','#2fbf8e']];
const TIPOS=[0,0,1,2,1,3,2,4];
let i,xp,q,resp,sorteadas;
root.innerHTML='<div class="jg"><div class="main" id="gm"></div><div class="side" id="gs"></div></div>';
const gm=$('gm'),gs=$('gs');
const red=(a,b)=>{const g=RP.gcd(a,b);return[a/g,b/g]};
const fm=(a,b)=>b===1?String(a):`${a}/${b}`;
function gera(tipo){let c;do{c=[rnd(1,5),rnd(1,5),rnd(1,4)]}while(c[0]+c[1]+c[2]<6||(tipo===4&&Math.max(...c)<2));
const t=c[0]+c[1]+c[2];let xi=rnd(0,2);if(tipo===4)while(c[xi]<2)xi=rnd(0,2);const yi=(xi+rnd(1,2))%3,x=c[xi],y=c[yi],cx=COR[xi],cy=COR[yi];
let num,den,txt,expl,esp;
if(tipo===0){num=x;den=t;txt=`Qual é a probabilidade de sortear uma bola <b>${cx[0]}</b>?`;expl=`P = favoráveis ÷ possíveis = ${x} ÷ ${t}`;esp=[[t-x,t],[x,t-x]]}
else if(tipo===1){num=t-x;den=t;txt=`Qual é a probabilidade de <b>NÃO</b> sortear uma bola ${cx[0]}?`;expl=`P(não ${cx[0]}) = 1 − P(${cx[0]}) = 1 − ${x}/${t} = ${t-x}/${t}`;esp=[[x,t],[t-x,x]]}
else if(tipo===2){num=x+y;den=t;txt=`Qual é a probabilidade de sortear uma bola <b>${cx[0]} ou ${cy[0]}</b>?`;expl=`Os dois eventos não acontecem juntos, então somamos: ${x}/${t} + ${y}/${t} = ${x+y}/${t}`;esp=[[x,t],[y,t]]}
else if(tipo===3){num=x*x;den=t*t;txt=`Sorteando <b>2 bolas com reposição</b>, qual é a probabilidade de <b>ambas serem ${cx[1]}</b>?`;expl=`Os sorteios são independentes: ${x}/${t} · ${x}/${t} = ${x*x}/${t*t}`;esp=[[x,t],[x*2,t*t],[x*x,t*2]]}
else{num=x*(x-1);den=t*(t-1);txt=`Sorteando <b>2 bolas sem reposição</b>, qual é a probabilidade de <b>ambas serem ${cx[1]}</b>?`;expl=`Na segunda retirada sobram ${x-1} ${cx[1]} em ${t-1} bolas: ${x}/${t} · ${x-1}/${t-1} = ${x*(x-1)}/${t*(t-1)}`;esp=[[x*x,t*t],[x,t]]}
const cor=red(num,den),val=cor[0]/cor[1],vistos=[val],ops=[];
for(const[nn,dd]of esp.concat([[num,den+1],[num+1,den],[den-num,den],[Math.max(1,num-1),den],[num,den*2]])){if(ops.length>=3)break;if(nn<1||dd<1||nn>dd)continue;const v=nn/dd;if(vistos.some(w=>Math.abs(w-v)<1e-9))continue;vistos.push(v);ops.push(red(nn,dd))}
while(ops.length<3){const dd=rnd(2,12),nn=rnd(1,dd-1),v=nn/dd;if(vistos.some(w=>Math.abs(w-v)<1e-9))continue;vistos.push(v);ops.push(red(nn,dd))}
return{c,t,tipo,txt,expl,cor,xi,opts:RP.shuffle(ops.concat([cor]))}}
function bolas(){const bs=[];q.c.forEach((k,ci)=>{for(let j=0;j<k;j++)bs.push(ci)});const rows=Math.ceil(bs.length/6);
let s=`<svg viewBox="0 0 280 ${rows*40+30}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Urna com ${q.c[0]} bolas vermelhas, ${q.c[1]} azuis e ${q.c[2]} verdes"><rect x="2" y="2" width="276" height="${rows*40+26}" rx="18" fill="#fbfaff" stroke="#cfc8f7" stroke-width="3"/>`;
bs.forEach((ci,k)=>{const sel=sorteadas&&sorteadas.includes(k);s+=`<circle cx="${34+(k%6)*42}" cy="${30+Math.floor(k/6)*40}" r="${sel?18:16}" fill="${COR[ci][2]}" stroke="${sel?'#262247':'#fff'}" stroke-width="${sel?5:2}"/>`});return s+'</svg>'}
function pan(){gs.innerHTML=`<h3>📐 A MATEMÁTICA DA SORTE</h3>
<div class="calc">${q.c.map((k,ci)=>`<span class="dot" style="background:${COR[ci][2]}"></span> ${COR[ci][1]}: <b>${k}</b>`).join('<br>')}<br><b>Total: ${q.t} bolas</b></div>
<div class="calc"><b>P = favoráveis ÷ possíveis</b><br>Complementar: P(não A) = 1 − P(A)<br>A ou B: P(A) + P(B)<br>A e B independentes: P(A) · P(B)</div>
${resp!=null?`<div class="calc"><b>Conta desta rodada</b><br>${q.expl}<br>= <b>${fm(...q.cor)}</b> ≈ ${n(100*q.cor[0]/q.cor[1],1)}%</div>`:''}`}
function rodada(){q=gera(TIPOS[i]);resp=null;sorteadas=null;
gm.innerHTML=`<div class="hud"><span>Rodada ${i+1} de ${N}</span><b>⚡ ${xp} XP</b></div>
<div class="stage" id="gst">${bolas()}</div><h3 class="qq">${q.txt}</h3>
<div class="opts" id="gOp">${q.opts.map((o,k)=>`<button class="a" type="button" data-k="${k}">${fm(...o)} <small>${n(100*o[0]/o[1],1)}%</small></button>`).join('')}</div>
<div class="msg info" id="gMsg" role="status">Escolha a fração correta.</div>
<div class="gbt"><button class="btn s" id="gSort" type="button" style="display:none">🎲 Sortear</button><button class="btn p" id="gNext" type="button" style="display:none"></button></div>`;
document.querySelectorAll('#gOp .a').forEach(b=>b.onclick=()=>responder(+b.dataset.k));$('gSort').onclick=sortear;$('gNext').onclick=prox;pan()}
function responder(k){if(resp!=null)return;resp=k;const o=q.opts[k],certo=o[0]===q.cor[0]&&o[1]===q.cor[1];
document.querySelectorAll('#gOp .a').forEach((b,j)=>{b.disabled=true;const p=q.opts[j];if(p[0]===q.cor[0]&&p[1]===q.cor[1])b.classList.add('ok');else if(j===k)b.classList.add('no')});
if(certo)xp+=15;const m=$('gMsg');m.className='msg '+(certo?'good':'bad');m.innerHTML=(certo?'🎉 Certo! +15 XP<br>':'💡 Quase! A resposta é '+fm(...q.cor)+'.<br>')+q.expl+` = <b>${fm(...q.cor)}</b>`;
$('gSort').style.display='';const b=$('gNext');b.style.display='';b.textContent=i<N-1?'Próxima rodada →':'Ver resultado →';pan()}
function sortear(){const total=q.t,a=rnd(0,total-1);let b=a;if(q.tipo===3)b=rnd(0,total-1);else if(q.tipo===4){while(b===a)b=rnd(0,total-1)}
const bs=[];q.c.forEach((k,ci)=>{for(let j=0;j<k;j++)bs.push(ci)});sorteadas=q.tipo>=3?[a,b]:[a];$('gst').innerHTML=bolas();
const nomes=sorteadas.map(k=>COR[bs[k]][0]);const m=$('gMsg');m.className='msg info';m.innerHTML=(m.innerHTML.split('<br>🎲')[0])+`<br>🎲 Sorteio de teste: saiu ${nomes.join(' e ')}. Sorteie de novo para ver que cada vez pode dar um resultado diferente!`}
function prox(){i++;if(i>=N){RP.fim(gm,xp,N*15,SL,start);return}rodada()}
function start(){i=0;xp=0;rodada()}
start()};

/* ═════════ 5. TORRE DO ROBÔ (PA e PG) ═════════ */
JOGOS['progressoes']=root=>{
const SL='progressoes',N=8,rnd=RP.rnd;
const sub=v=>`<sub>${v}</sub>`;
const termos=(a1,f,k=4)=>Array.from({length:k},(_,j)=>f(a1,j)).join(', ');
const G=[
()=>{const a=rnd(1,9),r=rnd(2,7);return{txt:`PA: ${termos(a,(x,j)=>x+j*r)}, … Qual é o <b>próximo termo</b>?`,ans:a+4*r,expl:`Razão r = ${a+r} − ${a} = ${r}. Próximo termo = ${a+3*r} + ${r} = <b>${a+4*r}</b>.`}},
()=>{const a=rnd(1,20),r=[-5,-4,-3,-2,2,3,4,5,6,7,8,9][rnd(0,11)];return{txt:`PA: ${termos(a,(x,j)=>x+j*r)}, … Qual é a <b>razão</b>?`,ans:r,expl:`r = a₂ − a₁ = ${a+r} − ${a<0?`(${a})`:a} = <b>${r}</b>.`}},
()=>{const a=rnd(1,10),r=rnd(2,6),k=rnd(8,15);return{txt:`Uma PA tem a₁ = ${a} e razão r = ${r}. Qual é o termo a${sub(k)}?`,ans:a+(k-1)*r,expl:`a${sub('n')} = a₁ + (n − 1)·r → a${sub(k)} = ${a} + ${k-1}·${r} = <b>${a+(k-1)*r}</b>.`}},
()=>{const a=rnd(1,5),q=rnd(2,3);return{txt:`PG: ${termos(a,(x,j)=>x*q**j)}, … Qual é o <b>próximo termo</b>?`,ans:a*q**4,expl:`Razão q = ${a*q} ÷ ${a} = ${q}. Próximo termo = ${a*q**3} · ${q} = <b>${a*q**4}</b>.`}},
()=>{const a=rnd(1,5),q=rnd(2,4);return{txt:`PG: ${termos(a,(x,j)=>x*q**j)}, … Qual é a <b>razão</b>?`,ans:q,expl:`q = a₂ ÷ a₁ = ${a*q} ÷ ${a} = <b>${q}</b>.`}},
()=>{const a=rnd(1,4),q=rnd(2,3),k=rnd(5,7);return{txt:`Uma PG tem a₁ = ${a} e razão q = ${q}. Qual é o termo a${sub(k)}?`,ans:a*q**(k-1),expl:`a${sub('n')} = a₁ · q${'<sup>n−1</sup>'} → a${sub(k)} = ${a} · ${q}<sup>${k-1}</sup> = ${a} · ${q**(k-1)} = <b>${a*q**(k-1)}</b>.`}},
()=>{const a=rnd(1,8),r=rnd(2,5),an=a+9*r;return{txt:`Uma PA tem a₁ = ${a} e razão r = ${r}. Qual é a <b>soma dos 10 primeiros termos</b> (S${sub(10)})?`,ans:(a+an)*5,expl:`a${sub(10)} = ${a} + 9·${r} = ${an}. S${sub(10)} = (${a} + ${an}) · 10 ÷ 2 = <b>${(a+an)*5}</b>.`}},
()=>{const pa=rnd(0,1)===0,a=rnd(2,6),d=pa?rnd(2,5):rnd(2,3),seq=termos(a,(x,j)=>pa?x+j*d:x*d**j);return{tipo:'esc',txt:`A sequência ${seq}, … é uma PA ou uma PG?`,ans:pa?'PA':'PG',expl:pa?`As <b>diferenças</b> entre termos vizinhos são sempre ${d}: é uma <b>PA</b> de razão ${d}.`:`As <b>divisões</b> entre termos vizinhos são sempre ${d}: é uma <b>PG</b> de razão ${d}.`}}];
let i,xp,acertos,q,resp;
root.innerHTML='<div class="jg"><div class="main" id="gm"></div><div class="side" id="gs"></div></div>';
const gm=$('gm'),gs=$('gs');
function torre(){const w=420,h=170,sw=(w-30)/N;let s=`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Torre com ${N} degraus, o robô está no degrau ${acertos}"><rect width="${w}" height="${h}" rx="16" fill="#f4f1ff"/>`;
for(let k=0;k<N;k++){const bh=14+k*14;s+=`<rect x="${15+k*sw}" y="${h-10-bh}" width="${sw-3}" height="${bh}" rx="5" fill="${k<acertos?'#7157e8':'#d9d3fa'}"/>`}
const rx=15+Math.max(0,acertos-1)*sw+sw/2,ry=h-10-(14+Math.max(0,acertos-1)*14)-6;
s+=`<text x="${acertos===0?22:rx}" y="${acertos===0?h-14:ry}" font-size="30" text-anchor="middle">🤖</text><text x="${w-22}" y="${h-10-(14+(N-1)*14)-8}" font-size="26" text-anchor="middle">🏁</text></svg>`;return s}
function pan(){gs.innerHTML=`<h3>📐 FÓRMULAS</h3><div class="calc"><b>PA (soma a razão)</b><br>r = a₂ − a₁<br>a${sub('n')} = a₁ + (n − 1)·r<br>S${sub('n')} = (a₁ + a${sub('n')})·n ÷ 2</div><div class="calc"><b>PG (multiplica pela razão)</b><br>q = a₂ ÷ a₁<br>a${sub('n')} = a₁ · q<sup>n−1</sup></div>${resp!=null?`<div class="calc"><b>Conta desta rodada</b><br>${q.expl}</div>`:''}`}
function rodada(){q=G[i]();resp=null;
gm.innerHTML=`<div class="hud"><span>Desafio ${i+1} de ${N}</span><b>⚡ ${xp} XP</b></div><div class="stage" id="gst">${torre()}</div><h3 class="qq">${q.txt}</h3>
${q.tipo==='esc'?`<div class="opts" id="gOp"><button class="a" type="button" data-v="PA">PA</button><button class="a" type="button" data-v="PG">PG</button></div>`:`<div class="ctl"><label for="pIn">Resposta</label><input id="pIn" class="ans" type="number" inputmode="numeric" step="1" placeholder="Digite o número"><button class="btn p" id="gOk" type="button">Responder</button></div>`}
<div class="msg info" id="gMsg" role="status">Resolva e ajude o robô a subir.</div><div class="gbt"><button class="btn p" id="gNext" type="button" style="display:none"></button></div>`;
if(q.tipo==='esc')document.querySelectorAll('#gOp .a').forEach(b=>b.onclick=()=>responder(b.dataset.v));
else{$('gOk').onclick=()=>responder($('pIn').value);$('pIn').onkeydown=e=>{if(e.key==='Enter')responder($('pIn').value)};$('pIn').focus()}
$('gNext').onclick=prox;pan()}
function responder(v){if(resp!=null)return;if(q.tipo!=='esc'&&String(v).trim()==='')return;resp=v;
const certo=q.tipo==='esc'?v===q.ans:Number(String(v).replace(',','.'))===q.ans;
if(q.tipo==='esc')document.querySelectorAll('#gOp .a').forEach(b=>{b.disabled=true;if(b.dataset.v===q.ans)b.classList.add('ok');else if(b.dataset.v===v)b.classList.add('no')});
else{$('pIn').disabled=true;$('gOk').disabled=true}
if(certo){xp+=15;acertos++}
$('gst').innerHTML=torre();const m=$('gMsg');m.className='msg '+(certo?'good':'bad');m.innerHTML=(certo?'🎉 Certo! +15 XP, o robô subiu um degrau.<br>':'💡 Quase! A resposta era '+q.ans+'.<br>')+q.expl;
const b=$('gNext');b.style.display='';b.textContent=i<N-1?'Próximo desafio →':'Ver resultado →';pan()}
function prox(){i++;if(i>=N){RP.fim(gm,xp,N*15,SL,start);return}rodada()}
function start(){i=0;xp=0;acertos=0;rodada()}
start()};
