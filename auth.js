/* RevisaPlay · contas e banco de dados (Supabase). Carregar depois de util.js */
(function(){
const cfg=window.RP_SUPABASE||{};
const configurado=!!(cfg.url&&cfg.key&&!/COLE_AQUI/.test(cfg.url));
const pronto=configurado&&!window.RP_BUNDLE&&window.supabase&&window.supabase.createClient;
RP.db=pronto?window.supabase.createClient(cfg.url,cfg.key):null;
RP.user=null;
const setUser=u=>{RP.user=u||null;RP.uid=u?u.id:null};
RP.nome=()=>{const u=RP.user;if(!u)return '';const m=u.user_metadata||{};return(m.nome||(u.email||'').split('@')[0]||'Estudante').trim()};

/* mensagens de erro em português */
RP.traduz=e=>{const m=String((e&&e.message)||e||'').toLowerCase();
if(m.includes('invalid login'))return 'E-mail ou senha incorretos.';
if(m.includes('already registered')||m.includes('already been registered'))return 'Este e-mail já tem conta. Toque em Entrar e use sua senha.';
if(m.includes('not confirmed'))return 'Confirme seu e-mail: enviamos um link para a sua caixa de entrada.';
if(m.includes('password should be')||m.includes('weak password'))return 'A senha precisa ter pelo menos 6 caracteres.';
if(m.includes('valid email')||m.includes('invalid email'))return 'Digite um e-mail válido, como nome@email.com.';
if(m.includes('rate limit')||m.includes('too many'))return 'Muitas tentativas seguidas. Espere um minuto e tente de novo.';
if(m.includes('failed to fetch')||m.includes('network'))return 'Não consegui falar com o servidor. Confira a conexão e a Project URL em supabase-config.js.';
return 'Algo deu errado: '+((e&&e.message)||e);};

/* barra do topo: Entrar / Criar conta ou Olá + Sair */
function acts(){const el=$('acts');if(!el)return;el.textContent='';
if(RP.user){const h=document.createElement('span');h.className='hi';h.textContent='Olá, '+RP.nome().split(' ')[0];
const b=document.createElement('button');b.type='button';b.className='btn s';b.id='sair';b.textContent='Sair';b.onclick=RP.sair;el.append(h,b)}
else{[['btn s','entrar.html#login','Entrar'],['btn p','entrar.html#cadastro','Criar conta']].forEach(([c,h,t])=>{const a=document.createElement('a');a.className=c;a.href=h;a.textContent=t;el.append(a)})}}
function redesenha(){acts();if(RP.initHome)RP.initHome();if(RP.initMat)RP.initMat()}

/* progresso: junta o que está no navegador com o que está no banco (vale o maior XP) */
async function carregar(){if(!RP.db||!RP.user)return;
const {data,error}=await RP.db.from('progresso').select('materia,xp');if(error)return;
const noBanco={};(data||[]).forEach(r=>{noBanco[r.materia]=r.xp});
const anonimo=(()=>{try{return JSON.parse(localStorage.getItem('rp_prog'))||{}}catch(e){return{}}})();
const junto={};[noBanco,RP.prog(),anonimo].forEach(o=>{for(const k in o)junto[k]=Math.max(junto[k]||0,o[k])});
RP.gravar(junto);try{localStorage.removeItem('rp_prog')}catch(e){}
const subir=Object.keys(junto).filter(k=>junto[k]>(noBanco[k]||0)).map(k=>({usuario_id:RP.uid,materia:k,xp:junto[k],atualizado_em:new Date().toISOString()}));
if(subir.length)await RP.db.from('progresso').upsert(subir,{onConflict:'usuario_id,materia'})}
RP.enviar=async(materia,xp)=>{if(!RP.db||!RP.uid)return;
try{await RP.db.from('progresso').upsert({usuario_id:RP.uid,materia,xp,atualizado_em:new Date().toISOString()},{onConflict:'usuario_id,materia'})}catch(e){}};

/* ações */
RP.entrar=async(email,senha)=>{const {data,error}=await RP.db.auth.signInWithPassword({email,password:senha});if(error)throw error;
setUser(data.user);await carregar();redesenha()};
RP.cadastrar=async(nome,email,senha,papel)=>{const {data,error}=await RP.db.auth.signUp({email,password:senha,options:{data:{nome,papel}}});if(error)throw error;
if(data.user&&Array.isArray(data.user.identities)&&data.user.identities.length===0)throw new Error('User already registered');
if(data.session){setUser(data.user);await carregar();redesenha();return'logado'}
return'confirmar'};
RP.sair=async()=>{if(RP.db)await RP.db.auth.signOut();setUser(null);redesenha();if($('praticar')||$('aprender'))return;toast('Você saiu da conta.')};

/* sessão guardada: ao abrir qualquer página, descobre quem está logado */
RP.ready=(async()=>{acts();if(!RP.db)return;
try{const {data}=await RP.db.auth.getSession();setUser(data.session&&data.session.user)}catch(e){setUser(null)}
redesenha();if(RP.user){await carregar();redesenha()}})();

/* página Entrar / Criar conta */
if($('auth')){
const cfgMsg=()=>window.RP_BUNDLE?'Prévia: o login de verdade funciona no projeto publicado.':!configurado?'O banco ainda não foi configurado: abra supabase-config.js e cole a Project URL.':!pronto?'Não foi possível carregar a biblioteca do Supabase. Confira a conexão com a internet.':'';
function tab(n){const c=n==='cadastro';$('tl').classList.toggle('on',!c);$('tc').classList.toggle('on',c);
$('login').style.display=c?'none':'block';$('signup').style.display=c?'block':'none';$('title').textContent=c?'Crie sua conta ✨':'Bem-vindo de volta 👋';history.replaceState(null,'',c?'#cadastro':'#login')}
$('tl').onclick=()=>tab('login');$('tc').onclick=()=>tab('cadastro');
document.querySelectorAll('[data-tab]').forEach(a=>a.onclick=e=>{e.preventDefault();tab(a.dataset.tab)});
tab(location.hash==='#cadastro'?'cadastro':'login');
if($('cfgmsg'))$('cfgmsg').textContent=cfgMsg()||'Seus dados ficam guardados com segurança e só você vê o seu progresso.';
const trava=(f,v)=>f.querySelectorAll('button[type=submit]').forEach(b=>{b.disabled=v});
const emailOk=e=>/^\S+@\S+\.\S+$/.test(e);
$('login').onsubmit=async e=>{e.preventDefault();const f=e.target,er=$('lerr');er.textContent='';
const em=$('le').value.trim().toLowerCase(),pw=$('lp').value;
if(cfgMsg())return er.textContent=cfgMsg();
if(!emailOk(em))return er.textContent='Digite um e-mail válido, como nome@email.com.';
if(!pw)return er.textContent='Digite sua senha.';
trava(f,true);try{await RP.entrar(em,pw);location.href='materias.html'}catch(x){er.textContent=RP.traduz(x);trava(f,false)}};
$('signup').onsubmit=async e=>{e.preventDefault();const f=e.target,er=$('err');er.textContent='';
const nome=$('nome').value.trim(),em=$('se').value.trim().toLowerCase(),pw=$('pw').value,papel=$('role').value.startsWith('Prof')?'professor':'aluno';
if(cfgMsg())return er.textContent=cfgMsg();
if(!nome)return er.textContent='Digite seu nome.';
if(!emailOk(em))return er.textContent='Digite um e-mail válido, como nome@email.com.';
if(pw.length<6)return er.textContent='A senha precisa ter pelo menos 6 caracteres.';
if(pw!==$('pw2').value)return er.textContent='As senhas não coincidem.';
trava(f,true);try{const r=await RP.cadastrar(nome,em,pw,papel);
if(r==='logado'){location.href='materias.html'}
else{f.reset();trava(f,false);tab('login');$('lerr').textContent='';toast('Conta criada! Enviamos um e-mail de confirmação. Clique no link e depois entre aqui.')}}
catch(x){er.textContent=RP.traduz(x);trava(f,false)}};
RP.ready.then(()=>{if(RP.user)location.replace('materias.html')})}
})();
