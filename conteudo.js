/* RevisaPlay · conteúdo das matérias (explicações). Para criar uma matéria nova, copie um bloco abaixo. */
const fr=RP.fr;
window.MATERIAS=[
/* ───────────── 1. SENO E COSSENO ───────────── */
{slug:'seno-cosseno',nome:'Seno e Cosseno',tema:'Trigonometria',ico:'✈️',max:120,
desc:'As razões que ligam ângulos e lados de um triângulo retângulo, e por que elas descrevem o voo de um avião.',
jogo:'Voo Trigonométrico',jogoDesc:'Você controla o ângulo de subida do avião. Ao lado, a conta de seno e cosseno acontece a cada movimento.',
aprender:()=>`
<h2>Onde nasce a trigonometria</h2>
<p>A trigonometria estuda a relação entre os <b>ângulos</b> e os <b>lados</b> de um triângulo. Tudo começa no <b>triângulo retângulo</b>, aquele que tem um ângulo de 90°. Nele, o lado maior, que fica oposto ao ângulo reto, é a <b>hipotenusa</b>. Os outros dois lados são os <b>catetos</b>.</p>
<p>Escolha um dos ângulos agudos e chame-o de θ (lê-se "teta"). Em relação a ele, o <b>cateto oposto</b> é o que fica "de frente" para θ e o <b>cateto adjacente</b> é o que fica encostado em θ (sem ser a hipotenusa).</p>
<figure class="fig"><svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triângulo retângulo com hipotenusa, cateto oposto e cateto adjacente ao ângulo theta"><rect width="400" height="220" rx="16" fill="#fbfaff"/><polygon points="40,180 260,180 260,50" fill="#eeeaff" stroke="#7157e8" stroke-width="3" stroke-linejoin="round"/><path d="M248 180 V168 H260" fill="none" stroke="#7157e8" stroke-width="2"/><path d="M80 180 A40 40 0 0 0 74.4 159.6" fill="none" stroke="#ff7a45" stroke-width="3"/><text x="90" y="173" font-size="18" font-weight="800" fill="#ff7a45">θ</text><text transform="translate(142,101) rotate(-30.6)" text-anchor="middle" font-size="13" font-weight="800" fill="#7157e8">hipotenusa</text><text x="272" y="112" font-size="13" font-weight="800" fill="#b45309">cateto oposto</text><text x="272" y="128" font-size="12" fill="#77758f">(de frente para θ)</text><text x="150" y="204" text-anchor="middle" font-size="13" font-weight="800" fill="#187655">cateto adjacente (encostado em θ)</text></svg><figcaption>Os três lados do triângulo retângulo, vistos a partir do ângulo θ.</figcaption></figure>

<h2>As definições</h2>
<p>As razões entre os lados dependem só do ângulo, e não do tamanho do triângulo. Por isso elas ganharam nome próprio:</p>
<div class="fm">sen θ = ${fr('cateto oposto','hipotenusa')} &nbsp;&nbsp; cos θ = ${fr('cateto adjacente','hipotenusa')} &nbsp;&nbsp; tg θ = ${fr('cateto oposto','cateto adjacente')}</div>
<div class="tip"><b class="t">Para não esquecer</b>Seno = <b>S</b>eparado, o cateto oposto, que fica de frente e "separado" do ângulo (pense na <b>altura</b>). Cosseno = <b>C</b>olado, o cateto adjacente, que fica colado no ângulo (pense no <b>avanço horizontal</b>). Os dois dividem pela hipotenusa.</div>

<h2>Valores que vale decorar</h2>
<table class="tb"><tr><th>ângulo</th><th>sen</th><th>cos</th><th>tg</th></tr>
<tr><td>30°</td><td>1/2 = 0,5</td><td>√3/2 ≈ 0,866</td><td>√3/3 ≈ 0,577</td></tr>
<tr><td>45°</td><td>√2/2 ≈ 0,707</td><td>√2/2 ≈ 0,707</td><td>1</td></tr>
<tr><td>60°</td><td>√3/2 ≈ 0,866</td><td>1/2 = 0,5</td><td>√3 ≈ 1,732</td></tr></table>
<p>Repare no padrão: o seno de 30° é igual ao cosseno de 60°. Isso acontece porque, num triângulo retângulo, os dois ângulos agudos somam 90°. O que é "oposto" para um ângulo é "adjacente" para o outro.</p>

<h2>A matemática do avião</h2>
<p>Um avião que voa com velocidade <b>v</b> subindo num ângulo θ forma um triângulo retângulo: a velocidade total é a hipotenusa, o avanço horizontal é o cateto adjacente e a subida é o cateto oposto. Então:</p>
<div class="fm">vx = v · cos θ &nbsp;&nbsp; (velocidade horizontal)<br>vy = v · sen θ &nbsp;&nbsp; (velocidade vertical)</div>
<div class="ex"><b class="t">Exemplo 1 · Avião a 200 km/h, subindo 30°</b>
vy = 200 · sen 30° = 200 · 0,5 = <b>100 km/h</b> de subida.<br>
vx = 200 · cos 30° ≈ 200 · 0,866 = <b>173,2 km/h</b> de avanço.</div>
<div class="ex"><b class="t">Exemplo 2 · Rampa de 10 m com 30° de inclinação</b>
Altura que a rampa alcança: 10 · sen 30° = 10 · 0,5 = <b>5 m</b>.<br>
Distância horizontal que ela ocupa: 10 · cos 30° ≈ 10 · 0,866 = <b>8,66 m</b>.</div>
<div class="ex"><b class="t">Exemplo 3 · Descobrindo o ângulo</b>
Um avião a 100 km/h sobe 60 km/h. Então sen θ = 60 ÷ 100 = 0,6. Na calculadora (tecla sen⁻¹ ou arcsen): θ ≈ <b>36,9°</b>.</div>

<h2>No ciclo trigonométrico</h2>
<p>Se a hipotenusa vale 1 (um círculo de raio 1), o ponto P do círculo tem coordenadas <b>(cos θ, sen θ)</b>: o cosseno é a posição no eixo x e o seno é a posição no eixo y. Isso permite falar de ângulos maiores que 90°.</p>
<figure class="fig"><svg viewBox="0 0 320 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ciclo trigonométrico com o seno no eixo vertical e o cosseno no eixo horizontal"><rect width="320" height="270" rx="16" fill="#fbfaff"/><circle cx="130" cy="140" r="100" fill="none" stroke="#cfc8f7" stroke-width="2"/><line x1="12" y1="140" x2="250" y2="140" stroke="#77758f" stroke-width="1.6"/><line x1="130" y1="22" x2="130" y2="258" stroke="#77758f" stroke-width="1.6"/><line x1="130" y1="140" x2="211.9" y2="82.6" stroke="#7157e8" stroke-width="3"/><line x1="130" y1="140" x2="211.9" y2="140" stroke="#2fbf8e" stroke-width="5"/><line x1="211.9" y1="140" x2="211.9" y2="82.6" stroke="#ff9f43" stroke-width="5"/><circle cx="211.9" cy="82.6" r="5.5" fill="#7157e8"/><text x="220" y="76" font-size="13" font-weight="800" fill="#7157e8">P</text><path d="M158 140 A28 28 0 0 0 152.9 123.9" fill="none" stroke="#ff7a45" stroke-width="2.5"/><text x="163" y="133" font-size="14" font-weight="800" fill="#ff7a45">θ</text><text x="171" y="158" text-anchor="middle" font-size="13" font-weight="800" fill="#187655">cos θ</text><text x="220" y="116" font-size="13" font-weight="800" fill="#b45309">sen θ</text><text x="232" y="156" font-size="11" fill="#77758f">1</text><text x="20" y="156" font-size="11" fill="#77758f">−1</text><text x="136" y="36" font-size="11" fill="#77758f">1</text><text x="136" y="254" font-size="11" fill="#77758f">−1</text></svg><figcaption>O raio mede 1. O segmento verde é o cosseno e o laranja é o seno do ângulo θ.</figcaption></figure>
<ul><li>Entre 0° e 90°, o seno <b>cresce</b> de 0 até 1 e o cosseno <b>diminui</b> de 1 até 0.</li><li>Seno e cosseno nunca passam de 1 nem ficam abaixo de −1.</li><li><b>Relação fundamental:</b> sen²θ + cos²θ = 1 (é o Teorema de Pitágoras no círculo de raio 1). Conferindo com 30°: 0,25 + 0,75 = 1.</li></ul>
<div class="tip"><b class="t">Erro comum</b>Calculadora no modo errado. Para ângulos em graus, ela precisa estar em <b>DEG</b>. Se estiver em RAD (radianos), sen 30° dá −0,988 em vez de 0,5.</div>

<h2>Resumo</h2>
<ul><li>sen θ = oposto ÷ hipotenusa e cos θ = adjacente ÷ hipotenusa.</li><li>Num movimento inclinado, o <b>seno</b> dá a parte vertical e o <b>cosseno</b> dá a parte horizontal.</li><li>Quanto maior o ângulo, mais seno (sobe mais) e menos cosseno (avança menos).</li></ul>`},

/* ───────────── 2. FUNÇÃO DO 1º GRAU ───────────── */
{slug:'funcao-afim',nome:'Função do 1º Grau',tema:'Funções',ico:'📈',max:120,
desc:'A função afim y = ax + b: como o gráfico é sempre uma reta e o que cada coeficiente faz com ela.',
jogo:'Ligue as Estrelas',jogoDesc:'Ajuste os coeficientes a e b para a reta passar por todas as estrelas. A equação e a tabela mudam ao lado.',
aprender:()=>`
<h2>O que é uma função do 1º grau</h2>
<p>É toda função que pode ser escrita como <b>f(x) = ax + b</b>, com a ≠ 0. Ela descreve situações em que uma quantidade cresce (ou diminui) sempre no mesmo ritmo.</p>
<div class="ex"><b class="t">Exemplo · Corrida de aplicativo</b>
A bandeirada custa R$ 5 e cada quilômetro custa R$ 3. O preço y para x quilômetros é <b>y = 3x + 5</b>. Para 4 km: y = 3·4 + 5 = <b>R$ 17</b>.</div>
<h2>Os dois coeficientes</h2>
<ul><li><b>a (coeficiente angular):</b> é a inclinação da reta. Mostra quanto y muda quando x aumenta 1. Se a &gt; 0 a reta <b>sobe</b> (função crescente). Se a &lt; 0 ela <b>desce</b> (função decrescente).</li>
<li><b>b (coeficiente linear):</b> é onde a reta corta o eixo y, no ponto <b>(0, b)</b>. No exemplo do aplicativo, é a bandeirada.</li></ul>
<figure class="fig">${RP.graf({w:380,h:300,xmin:-1,xmax:4,ymin:-1,ymax:7,alt:'Gráfico da reta y = 2x + 1',curves:[{f:x=>2*x+1}],pts:[{x:0,y:1,l:'(0, 1)',dx:10,dy:16},{x:1,y:3,l:'(1, 3)',dx:10,dy:16},{x:-0.5,y:0,l:'raiz',dx:-6,dy:-10,an:'end'}]})}<figcaption>Gráfico de y = 2x + 1. Cada passo de 1 em x faz y subir 2 (a = 2). A reta corta o eixo y em 1 (b = 1).</figcaption></figure>
<h2>A raiz da função</h2>
<p>A <b>raiz</b> é o valor de x onde a reta corta o eixo x, isto é, onde y = 0:</p>
<div class="fm">ax + b = 0 &nbsp;→&nbsp; x = ${fr('−b','a')}</div>
<div class="ex"><b class="t">Exemplo · f(x) = 2x − 6</b>
a = 2 (crescente) e b = −6 (corta o eixo y em −6).<br>Raiz: 2x − 6 = 0 → 2x = 6 → <b>x = 3</b>.</div>
<h2>Como descobrir a equação da reta</h2>
<p>Se você conhece dois pontos (x₁, y₁) e (x₂, y₂), calcule o coeficiente angular e depois o b:</p>
<div class="fm">a = ${fr('y₂ − y₁','x₂ − x₁')} &nbsp;&nbsp; e depois &nbsp;&nbsp; b = y₁ − a · x₁</div>
<div class="ex"><b class="t">Exemplo · Reta que passa por (1, 3) e (3, 7)</b>
a = (7 − 3) ÷ (3 − 1) = 4 ÷ 2 = <b>2</b>.<br>Substituindo (1, 3): 3 = 2·1 + b → <b>b = 1</b>.<br>A função é <b>y = 2x + 1</b>, a mesma do gráfico acima.</div>
<div class="tip"><b class="t">Atenção ao sinal</b>Quando a é negativo, a reta desce. Por exemplo, y = −2x + 6 vale 6 em x = 0 e chega a zero em x = 3.</div>
<h2>Resumo</h2>
<ul><li>y = ax + b tem como gráfico uma <b>reta</b>.</li><li>a &gt; 0: crescente. a &lt; 0: decrescente. b: onde corta o eixo y.</li><li>Raiz: x = −b ÷ a. Coeficiente angular: a = Δy ÷ Δx.</li></ul>`},

/* ───────────── 3. FUNÇÃO DO 2º GRAU ───────────── */
{slug:'funcao-quadratica',nome:'Função do 2º Grau',tema:'Funções',ico:'🏀',max:100,
desc:'A parábola: concavidade, raízes, vértice e o lançamento de uma bola até a cesta.',
jogo:'Arremesso na Parábola',jogoDesc:'Escolha os coeficientes da parábola para a bola passar pelas cestas. Delta, raízes e vértice aparecem ao lado.',
aprender:()=>`
<h2>O que é uma função do 2º grau</h2>
<p>É toda função da forma <b>f(x) = ax² + bx + c</b>, com a ≠ 0. O gráfico é uma curva chamada <b>parábola</b>. Ela aparece em arremessos, na antena parabólica e nos faróis dos carros.</p>
<ul><li><b>a</b> define a concavidade: a &gt; 0, a parábola abre <b>para cima</b> (formato ∪); a &lt; 0, abre <b>para baixo</b> (formato ∩).</li><li><b>c</b> é onde a curva corta o eixo y, no ponto (0, c).</li><li><b>b</b> ajuda a deslocar a curva e entra no cálculo do vértice.</li></ul>
<h2>Raízes e o discriminante Δ</h2>
<p>As raízes são os valores de x em que y = 0. Elas saem da fórmula de Bhaskara:</p>
<div class="fm">Δ = b² − 4ac &nbsp;&nbsp; x = ${fr('−b ± √Δ','2a')}</div>
<ul><li>Δ &gt; 0: <b>duas</b> raízes reais diferentes (a parábola corta o eixo x em dois pontos).</li><li>Δ = 0: <b>uma</b> raiz (a parábola apenas toca o eixo x).</li><li>Δ &lt; 0: <b>nenhuma</b> raiz real (a parábola não encosta no eixo x).</li></ul>
<h2>O vértice</h2>
<p>O vértice é o ponto mais alto (se a &lt; 0) ou mais baixo (se a &gt; 0) da parábola:</p>
<div class="fm">x<sub>v</sub> = ${fr('−b','2a')} &nbsp;&nbsp; y<sub>v</sub> = ${fr('−Δ','4a')}</div>
<div class="ex"><b class="t">Exemplo · f(x) = x² − 6x + 5</b>
a = 1, b = −6, c = 5. Como a &gt; 0, abre para cima. Corta o eixo y em (0, 5).<br>
Δ = (−6)² − 4·1·5 = 36 − 20 = <b>16</b>.<br>
Raízes: x = (6 ± √16) ÷ 2 = (6 ± 4) ÷ 2, então <b>x = 5</b> ou <b>x = 1</b>.<br>
Vértice: x<sub>v</sub> = 6 ÷ 2 = 3 e y<sub>v</sub> = −16 ÷ 4 = −4. O vértice é <b>(3, −4)</b>.</div>
<figure class="fig">${RP.graf({w:420,h:300,xmin:-1,xmax:7,ymin:-5,ymax:7,alt:'Gráfico da parábola y = x² − 6x + 5',curves:[{f:x=>x*x-6*x+5}],pts:[{x:1,y:0,l:'(1, 0)',dx:-8,dy:-10,an:'end'},{x:5,y:0,l:'(5, 0)',dx:8,dy:-10},{x:3,y:-4,l:'vértice (3, −4)',dx:0,dy:20,an:'middle',color:'#ff7a45'},{x:0,y:5,l:'(0, 5)',dx:10,dy:-6}]})}<figcaption>Parábola de y = x² − 6x + 5, com as raízes em x = 1 e x = 5 e o vértice em (3, −4).</figcaption></figure>
<h2>Aplicação: o arremesso</h2>
<p>A altura de uma bola lançada para cima segue uma função do 2º grau no tempo. Como a concavidade é para baixo, o vértice é a <b>altura máxima</b>.</p>
<div class="ex"><b class="t">Exemplo · h(t) = −5t² + 20t</b>
a = −5, b = 20, c = 0 (a bola sai do chão).<br>
Tempo da altura máxima: t<sub>v</sub> = −20 ÷ (2·(−5)) = <b>2 s</b>.<br>
Altura máxima: h(2) = −5·4 + 20·2 = −20 + 40 = <b>20 m</b>.<br>
Quando volta ao chão: −5t² + 20t = 0 → t = 0 ou t = 4. Ela fica <b>4 s</b> no ar.</div>
<div class="tip"><b class="t">Erro comum</b>Esquecer os sinais em Bhaskara. Escreva sempre os valores entre parênteses: com b = −6, o termo −b vale −(−6) = +6.</div>
<h2>Resumo</h2>
<ul><li>y = ax² + bx + c tem como gráfico uma <b>parábola</b>.</li><li>Δ = b² − 4ac diz quantas raízes existem.</li><li>Vértice: (−b ÷ 2a , −Δ ÷ 4a).</li></ul>`},

/* ───────────── 4. PROBABILIDADE ───────────── */
{slug:'probabilidade',nome:'Probabilidade',tema:'Estatística e Probabilidade',ico:'🎲',max:120,
desc:'Como medir a chance de um evento acontecer: casos favoráveis, casos possíveis e as regras para combinar eventos.',
jogo:'Urna da Sorte',jogoDesc:'Observe as bolas na urna, calcule a probabilidade certa e depois sorteie para ver a sorte em ação.',
aprender:()=>`
<h2>A ideia central</h2>
<p>Um <b>experimento aleatório</b> é aquele em que não dá para prever o resultado, como lançar um dado ou sortear uma bola. O conjunto de todos os resultados possíveis é o <b>espaço amostral</b> (Ω). Um <b>evento</b> é o conjunto de resultados que nos interessam.</p>
<div class="fm">P(A) = ${fr('número de casos favoráveis','número de casos possíveis')}</div>
<p>A probabilidade é sempre um número entre <b>0</b> (impossível) e <b>1</b> (certo). Ela pode ser escrita como fração, decimal ou porcentagem.</p>
<div class="ex"><b class="t">Exemplo · Sair número par no dado</b>
Possíveis: 6 faces (Ω = {1, 2, 3, 4, 5, 6}). Favoráveis: 2, 4 e 6, ou seja, 3.<br>P(par) = 3 ÷ 6 = 1/2 = <b>50%</b>.</div>
<h2>Regras para combinar eventos</h2>
<ul><li><b>Evento complementar:</b> P(não A) = 1 − P(A).</li>
<li><b>Um evento OU outro</b> (que não acontecem juntos): P(A ou B) = P(A) + P(B).</li>
<li><b>Um evento E outro</b> (independentes, um não afeta o outro): P(A e B) = P(A) · P(B).</li></ul>
<div class="ex"><b class="t">Exemplo · Urna com 3 bolas vermelhas e 2 azuis</b>
P(vermelha) = 3/5.<br>P(não vermelha) = 1 − 3/5 = <b>2/5</b>.<br>
Duas retiradas <b>com reposição</b> (a bola volta para a urna): P(vermelha e vermelha) = 3/5 · 3/5 = <b>9/25</b>.<br>
Duas retiradas <b>sem reposição</b>: depois da primeira, restam 2 vermelhas em 4 bolas. P = 3/5 · 2/4 = 6/20 = <b>3/10</b>.</div>
<h2>Dois dados</h2>
<p>Ao lançar dois dados, há 6 × 6 = <b>36</b> resultados possíveis. A tabela mostra a soma de cada um. As somas iguais a 7 estão destacadas:</p>
<figure class="fig"><table class="tb dados">${[0,1,2,3,4,5,6].map(r=>'<tr>'+[0,1,2,3,4,5,6].map(c=>r===0&&c===0?'<th>+</th>':r===0?`<th>${c}</th>`:c===0?`<th>${r}</th>`:`<td class="${r+c===7?'hl':''}">${r+c}</td>`).join('')+'</tr>').join('')}</table><figcaption>Linhas: dado 1. Colunas: dado 2. Há 6 casos com soma 7.</figcaption></figure>
<div class="ex"><b class="t">Exemplo · Soma 7 com dois dados</b>
Favoráveis: 6 (1+6, 2+5, 3+4, 4+3, 5+2, 6+1). Possíveis: 36.<br>P(soma 7) = 6 ÷ 36 = 1/6 ≈ <b>16,7%</b>.</div>
<div class="tip"><b class="t">Erro comum</b>Achar que "sem reposição" não muda nada. Mudou: o total de bolas diminui e a quantidade da cor sorteada também. Por isso o segundo fator é diferente do primeiro.</div>
<h2>Resumo</h2>
<ul><li>P = favoráveis ÷ possíveis, entre 0 e 1.</li><li>"Não A": 1 − P(A). "A ou B": soma. "A e B" independentes: produto.</li><li>Sem reposição, os números do segundo sorteio mudam.</li></ul>`},

/* ───────────── 5. PA E PG ───────────── */
{slug:'progressoes',nome:'Progressões (PA e PG)',tema:'Sequências',ico:'🪜',max:120,
desc:'Sequências com padrão: na PA soma-se sempre o mesmo valor, na PG multiplica-se sempre pelo mesmo valor.',
jogo:'Torre do Robô',jogoDesc:'Resolva desafios de PA e PG para o robô subir os degraus da torre até a bandeira.',
aprender:()=>`
<h2>Sequências com padrão</h2>
<p>Uma <b>progressão</b> é uma sequência de números em que cada termo nasce do anterior por uma regra fixa. Existem dois tipos principais.</p>
<h2>Progressão Aritmética (PA)</h2>
<p>Cada termo é o anterior <b>mais</b> um valor fixo, a <b>razão r</b>.</p>
<div class="fm">r = a₂ − a₁ &nbsp;&nbsp; a<sub>n</sub> = a₁ + (n − 1) · r &nbsp;&nbsp; S<sub>n</sub> = ${fr('(a₁ + a<sub>n</sub>) · n','2')}</div>
<div class="ex"><b class="t">Exemplo · PA: 3, 7, 11, 15, …</b>
Razão: r = 7 − 3 = <b>4</b>.<br>Décimo termo: a₁₀ = 3 + 9·4 = <b>39</b>.<br>Soma dos 10 primeiros: S₁₀ = (3 + 39) · 10 ÷ 2 = <b>210</b>.</div>
<p>Dizem que o matemático Gauss, quando criança, somou os números de 1 a 100 juntando os extremos: (1 + 100) · 100 ÷ 2 = <b>5050</b>. É a fórmula da soma da PA.</p>
<h2>Progressão Geométrica (PG)</h2>
<p>Cada termo é o anterior <b>multiplicado</b> por um valor fixo, a <b>razão q</b>.</p>
<div class="fm">q = a₂ ÷ a₁ &nbsp;&nbsp; a<sub>n</sub> = a₁ · q<sup>n − 1</sup> &nbsp;&nbsp; S<sub>n</sub> = ${fr('a₁ · (q<sup>n</sup> − 1)','q − 1')}</div>
<div class="ex"><b class="t">Exemplo · PG: 2, 6, 18, 54, …</b>
Razão: q = 6 ÷ 2 = <b>3</b>.<br>Sexto termo: a₆ = 2 · 3⁵ = 2 · 243 = <b>486</b>.<br>Soma dos 6 primeiros: S₆ = 2 · (3⁶ − 1) ÷ (3 − 1) = 2 · 728 ÷ 2 = <b>728</b>.</div>
<h2>Crescimento linear × crescimento explosivo</h2>
<p>A PA cresce de forma constante, como uma escada. A PG cresce cada vez mais rápido, como bactérias que dobram a cada hora ou juros compostos.</p>
<div class="duo"><figure class="fig">${RP.bars([3,7,11,15,19,23],'#7157e8',300,200,'Barras da PA 3, 7, 11, 15, 19, 23')}<figcaption>PA (r = 4): sobe sempre 4.</figcaption></figure><figure class="fig">${RP.bars([1,2,4,8,16,32],'#ff7a45',300,200,'Barras da PG 1, 2, 4, 8, 16, 32')}<figcaption>PG (q = 2): dobra a cada passo.</figcaption></figure></div>
<div class="tip"><b class="t">Como identificar</b>Veja se a <b>diferença</b> entre termos vizinhos é sempre a mesma (PA) ou se a <b>divisão</b> entre eles é sempre a mesma (PG). Em 3, 6, 12, 24 as diferenças são 3, 6, 12 (variam), mas as divisões são sempre 2: é uma PG.</div>
<h2>Resumo</h2>
<ul><li>PA: soma a razão r. a<sub>n</sub> = a₁ + (n − 1)·r.</li><li>PG: multiplica pela razão q. a<sub>n</sub> = a₁·q<sup>n−1</sup>.</li><li>Para a razão: PA usa subtração, PG usa divisão.</li></ul>`}
];
