/* RevisaPlay · lógica das páginas (carregar por último: util.js, conteudo.js, jogos.js, app.js) */

/* ── INÍCIO: painel do estudante e lista de matérias ── */
RP.initHome=()=>{
if($('dnome'))$('dnome').textContent='👋 Olá, '+(RP.user?RP.nome().split(' ')[0]:'estudante')+'!';
if($('dnota'))$('dnota').textContent=RP.user?'Seu progresso está salvo na sua conta.':RP.db?'Entre na sua conta para salvar seu progresso.':'Veja sua evolução (fica salva neste navegador).';
if($('dxp')){const p=RP.prog(),feitas=MATERIAS.filter(m=>p[m.slug]>0).length,med=MATERIAS.filter(m=>p[m.slug]>=.8*m.max).length;
$('dxp').textContent=RP.total();$('dpr').textContent=`${feitas}/${MATERIAS.length}`;$('dme').textContent=med;$('dbar').style.width=`${feitas/MATERIAS.length*100}%`;
const hoje=MATERIAS[Math.floor(Date.now()/864e5)%MATERIAS.length];
$('dmis').innerHTML=`Hoje: <a href="${RP.link('praticar',hoje.slug)}" style="text-decoration:underline">${hoje.ico} ${hoje.nome}</a>`}
if($('chips'))$('chips').innerHTML=MATERIAS.map(m=>`<a class="chip" href="${RP.mat()}">${m.ico} ${m.nome}</a>`).join('')};

/* ── MATÉRIAS: cartões com os botões Aprender e Praticar ── */
RP.initMat=()=>{const g=$('mgrid');if(!g)return;const p=RP.prog();
g.innerHTML=MATERIAS.map(m=>`<article class="mat"><div class="ico">${m.ico}</div><small>${m.tema.toUpperCase()}</small><h3>${m.nome}</h3><p>${m.desc}</p><div class="jogo">🎮 Jogo: <b>${m.jogo}</b></div>${p[m.slug]>0?`<div class="best">${p[m.slug]>=.8*m.max?'🏅':'⚡'} Melhor: ${p[m.slug]} de ${m.max} XP</div>`:'<div class="best" style="color:var(--c)">Ainda não jogou</div>'}<div class="bts"><a class="btn s" href="${RP.link('aprender',m.slug)}">📖 Aprender</a><a class="btn p" href="${RP.link('praticar',m.slug)}">🎮 Praticar</a></div></article>`).join('')};

/* ── APRENDER: explicação detalhada da matéria ── */
RP.aprender=()=>{const el=$('aprender');if(!el)return;RP.keys=null;const m=MATERIAS.find(x=>x.slug===RP.slug());
if(!m){el.innerHTML=`<div class="art"><h2>Matéria não encontrada</h2><p>Escolha uma matéria na lista.</p><a class="btn p" href="${RP.mat()}">Ver matérias</a></div>`;return}
el.innerHTML=`<div class="crumbs"><a href="${RP.mat()}">Matérias</a> › ${m.nome} › Aprender</div><div class="ph"><small>${m.ico} ${m.tema.toUpperCase()}</small><h1>${m.nome}</h1><p>${m.desc}</p></div><article class="art">${m.aprender()}<div class="next"><a class="btn s" href="${RP.mat()}">← Todas as matérias</a><a class="btn p" href="${RP.link('praticar',m.slug)}">🎮 Praticar jogando →</a></div></article>`;
if(!window.RP_BUNDLE)document.title=`${m.nome} — RevisaPlay`;window.scrollTo(0,0)};

/* ── PRATICAR: o jogo da matéria ── */
RP.praticar=()=>{const el=$('praticar');if(!el)return;RP.keys=null;const m=MATERIAS.find(x=>x.slug===RP.slug());
if(!m){el.innerHTML=`<div class="art"><h2>Jogo não encontrado</h2><p>Escolha uma matéria na lista.</p><a class="btn p" href="${RP.mat()}">Ver matérias</a></div>`;return}
el.innerHTML=`<div class="crumbs"><a href="${RP.mat()}">Matérias</a> › ${m.nome} › Praticar</div><div class="ph"><small>🎮 PRATICAR · ${m.nome.toUpperCase()}</small><h1>${m.jogo}</h1><p>${m.jogoDesc} <a href="${RP.link('aprender',m.slug)}" style="color:var(--r);font-weight:800">Precisa rever o conceito?</a></p></div><div id="jogo"></div>`;
if(!window.RP_BUNDLE)document.title=`${m.jogo} — RevisaPlay`;JOGOS[m.slug]($('jogo'));window.scrollTo(0,0)};

RP.initHome();RP.initMat();
if(!window.RP_BUNDLE){
if($('aprender')){RP.aprender();addEventListener('hashchange',RP.aprender)}
if($('praticar')){RP.praticar();addEventListener('hashchange',RP.praticar)}}
