/* RevisaPlay · utilidades compartilhadas (carregar primeiro) */
const $=id=>document.getElementById(id);
function toast(m){const t=$('toast');if(!t)return;t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),4500)}
const RP=window.RP={};
/* links: nas páginas reais usam arquivos .html; na prévia online usam #rotas */
RP.mat=()=>window.RP_BUNDLE?'#materias':'materias.html';
RP.link=(k,s)=>window.RP_BUNDLE?`#${k}-${s}`:`${k}.html#${s}`;
RP.slug=()=>window.RP_SLUG?window.RP_SLUG():location.hash.slice(1);
/* progresso: melhor pontuação (XP) de cada matéria. Fica no navegador e, com conta, também no banco */
const KP='rp_prog';
RP.uid=null;
RP.chave=()=>RP.uid?KP+':'+RP.uid:KP;
RP.prog=()=>{try{return JSON.parse(localStorage.getItem(RP.chave()))||{}}catch(e){return{}}};
RP.gravar=p=>{try{localStorage.setItem(RP.chave(),JSON.stringify(p))}catch(e){}};
RP.salvar=(s,xp)=>{const p=RP.prog();if(!(p[s]>=xp)){p[s]=xp;RP.gravar(p);if(RP.enviar)RP.enviar(s,xp)}};
RP.total=()=>Object.values(RP.prog()).reduce((a,b)=>a+b,0);
/* formatação */
RP.num=(n,d=2)=>String(+Number(n).toFixed(d)).replace('.',',');
RP.fr=(a,b)=>`<span class="frac"><span>${a}</span><span>${b}</span></span>`;
RP.gcd=(a,b)=>b?RP.gcd(b,a%b):Math.abs(a);
RP.rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
RP.shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* teclado: cada jogo registra RP.keys quando precisa */
RP.keys=null;document.addEventListener('keydown',e=>{if(RP.keys)RP.keys(e)});
/* plano cartesiano em SVG */
RP.gmap=c=>{const W=c.w||360,H=c.h||300,m=c.m||26,sx=(W-2*m)/(c.xmax-c.xmin),sy=(H-2*m)/(c.ymax-c.ymin);return{W,H,m,X:x=>m+(x-c.xmin)*sx,Y:y=>H-m-(y-c.ymin)*sy}};
RP.graf=c=>{const{W,H,m,X,Y}=RP.gmap(c),id='cp'+Math.random().toString(36).slice(2,8);
let s=`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${c.alt||'Gráfico no plano cartesiano'}"><rect width="${W}" height="${H}" rx="16" fill="#fbfaff"/><defs><clipPath id="${id}"><rect x="${m}" y="${m}" width="${W-2*m}" height="${H-2*m}"/></clipPath></defs>`;
for(let x=Math.ceil(c.xmin);x<=c.xmax;x++)s+=`<line x1="${X(x)}" y1="${m}" x2="${X(x)}" y2="${H-m}" stroke="#e8e5f6"/>`;
for(let y=Math.ceil(c.ymin);y<=c.ymax;y++)s+=`<line x1="${m}" y1="${Y(y)}" x2="${W-m}" y2="${Y(y)}" stroke="#e8e5f6"/>`;
const ax=Math.min(Math.max(0,c.xmin),c.xmax),ay=Math.min(Math.max(0,c.ymin),c.ymax);
s+=`<line x1="${m}" y1="${Y(ay)}" x2="${W-m}" y2="${Y(ay)}" stroke="#77758f" stroke-width="1.8"/><line x1="${X(ax)}" y1="${m}" x2="${X(ax)}" y2="${H-m}" stroke="#77758f" stroke-width="1.8"/>`;
for(let x=Math.ceil(c.xmin);x<=c.xmax;x++)if(x!==0)s+=`<text x="${X(x)}" y="${Y(ay)+13}" font-size="10" text-anchor="middle" fill="#77758f">${x}</text>`;
for(let y=Math.ceil(c.ymin);y<=c.ymax;y++)if(y!==0)s+=`<text x="${X(ax)-6}" y="${Y(y)+3.5}" font-size="10" text-anchor="end" fill="#77758f">${y}</text>`;
s+=`<text x="${W-m-3}" y="${Y(ay)-6}" font-size="13" font-style="italic" text-anchor="end" fill="#77758f">x</text><text x="${X(ax)+8}" y="${m+11}" font-size="13" font-style="italic" fill="#77758f">y</text><g clip-path="url(#${id})">`;
for(const cv of c.curves||[]){let d='',pen=false;for(let k=0;k<=240;k++){const x=c.xmin+(c.xmax-c.xmin)*k/240,y=cv.f(x);if(!isFinite(y)||y<c.ymin-3||y>c.ymax+3){pen=false;continue}d+=`${pen?'L':'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`;pen=true}
s+=`<path d="${d}" fill="none" stroke="${cv.color||'#7157e8'}" stroke-width="${cv.sw||3.5}" stroke-linecap="round" stroke-linejoin="round"/>`}
s+='</g>';
for(const p of c.pts||[]){const px=X(p.x),py=Y(p.y);
if(p.t==='star')s+=`<text x="${px}" y="${py+8}" font-size="24" text-anchor="middle" fill="${p.color||'#f5b301'}" stroke="#fff" stroke-width=".8">★</text>`;
else if(p.t==='ring')s+=`<circle cx="${px}" cy="${py}" r="10" fill="none" stroke="${p.color||'#f5b301'}" stroke-width="4.5"/>`;
else s+=`<circle cx="${px}" cy="${py}" r="${p.r||5}" fill="${p.color||'#7157e8'}" stroke="#fff" stroke-width="1.5"/>`;
if(p.l)s+=`<text x="${px+(p.dx??10)}" y="${py+(p.dy??-10)}" font-size="12" font-weight="800" fill="${p.lc||'#262247'}" text-anchor="${p.an||'start'}">${p.l}</text>`}
return s+(c.extra||'')+'</svg>'};
/* gráfico de barras simples (para sequências) */
RP.bars=(v,col,w,h,alt)=>{const mx=Math.max(...v),bw=(w-20)/v.length;let s=`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${alt||'Gráfico de barras'}"><rect width="${w}" height="${h}" rx="16" fill="#fbfaff"/>`;
v.forEach((x,i)=>{const bh=(h-62)*x/mx,bx=10+i*bw+4;s+=`<rect x="${bx}" y="${h-28-bh}" width="${bw-8}" height="${bh}" rx="6" fill="${col}"/><text x="${bx+(bw-8)/2}" y="${h-33-bh}" text-anchor="middle" font-size="12" font-weight="800" fill="#262247">${x}</text><text x="${bx+(bw-8)/2}" y="${h-10}" text-anchor="middle" font-size="11" fill="#77758f">a${i+1}</text>`});return s+'</svg>'};
/* tela final de um jogo */
RP.fim=(el,xp,max,slug,again)=>{RP.salvar(slug,xp);const r=xp/max;
el.innerHTML=`<div class="final"><div class="t">${r>=.8?'🏆':r>=.5?'🎉':'💪'}</div><h3>Fim do desafio!</h3><p>Você ganhou <b>${xp} de ${max} XP</b>. ${r>=.8?'Medalha conquistada! 🏅':'Faça pelo menos 80% do XP para ganhar a medalha.'}</p>${RP.db&&!RP.user?'<p>💾 <a href="entrar.html#login" style="color:var(--r);font-weight:800">Entre na sua conta</a> para guardar seu XP.</p>':''}<div class="fbt"><button class="btn p" id="fAg" type="button">Jogar de novo ↻</button><a class="btn s" href="${RP.link('aprender',slug)}">📖 Rever o conceito</a><a class="btn s" href="${RP.mat()}">Outras matérias</a></div></div>`;
$('fAg').onclick=again};
