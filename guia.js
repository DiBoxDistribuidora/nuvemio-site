// Painel de demonstração: empresa, pedidos e valores fictícios, gerados em exemplo.js
const toggles = Object.fromEntries(sections.filter(s=>s.optional).map(s=>[s.key,true]));
end.value = exemplo.hoje();
start.value = exemplo.diaDe(Date.now() - 29*864e5);
start.min = end.min = exemplo.primeiro;
function lerExemplo() {
  dashboard = {mode:'preview',toggles,data:summarize(exemplo.ler(start.value,end.value),tenant)};
}
function loadExample() {
  lerExemplo();
  environment.textContent = 'Demonstração ao vivo · dados fictícios';
  render();
}
byId('period').addEventListener('submit', event=>{
  event.preventDefault();
  if (start.value > end.value) { notice.hidden=false; notice.textContent='A data inicial deve anteceder a final.'; return; }
  notice.hidden=true;
  loadExample();
});
loadExample();

// Ao vivo: algo acontece a cada poucos segundos e só os números que mudaram são trocados na tela.
const modulosVivos = new Set(['executiva','atendimento','trafego','marketplaces','financeiro','estoque','saude']);
const textosDe = no => { const w = document.createTreeWalker(no,NodeFilter.SHOW_TEXT), lista = []; while (w.nextNode()) lista.push(w.currentNode); return lista; };
function atualizarAoVivo() {
  if (document.hidden || (typeof cenaAtual !== 'undefined' && cenaAtual)) return;
  exemplo.acontecer();
  if (end.value < exemplo.hoje()) return;           // período antigo não muda
  lerExemplo();
  if (!modulosVivos.has(current)) return;
  const antes = [...content.children], foco = document.activeElement;
  if (antes.some(no=>no.classList.contains('chart') && no.contains(foco))) return;
  disposeView?.(); disposeView = undefined;
  desenhar();
  const depois = [...content.children];
  if (antes.length !== depois.length) return;
  content.replaceChildren(...antes.map((velho,i)=>{
    const novo = depois[i];
    if (novo.classList.contains('chart')) return novo;
    const a = textosDe(velho), b = textosDe(novo);
    if (a.length !== b.length) return novo;
    a.forEach((t,k)=>{
      if (t.data === b[k].data) return;
      t.data = b[k].data;
      const alvo = t.parentElement; alvo.classList.remove('mudou'); void alvo.offsetWidth; alvo.classList.add('mudou');
    });
    return velho;
  }));
  if (foco && foco.isConnected && foco !== document.activeElement && foco !== document.body) foco.focus({preventScroll:true});
}
setInterval(atualizarAoVivo,8000);
const lessons = [
  ['executiva','Como ler o painel','Essa é a sua empresa em uma única tela! Seja bem-vindo à Nuvem IO. - Inteligência Operacional. Comece pelo período: altere as datas e clique em Aplicar. Depois me acompanhe pelos cartões: faturamento, pedidos, leads, investimento, retorno, ticket médio e repasse. Os números são fictícios e mudam ao vivo.'],
  ['executiva','Receita, retorno e tendência','Leia o faturamento junto com o investimento. O ROAS relaciona receita atribuída e gasto de mídia. Explore o gráfico e confira no fim da tela quando cada fonte informou dados.'],
  ['equipe','Conheça a equipe de IA','Agora conheça quem trabalha na operação. Cada canal tem um personagem com ficha oficial, o mesmo em todo lugar. Começo pelo DIO., o diretor de IA: ele fala com o dono pelo WhatsApp e só age com o seu “ok”.'],
  ['equipe','IO. · prazer, sou eu!','Essa sou eu, a IO.! Moro no painel, explico cada tela e aviso quando algo pede atenção. Repare na minha estrela: ela só pulsa quando há um alerta de verdade.'],
  ['equipe','Personas do Comercial','No WhatsApp comercial, a atendente vende no número da própria empresa. A Dandara atende a Nuvem Go., nosso cliente nº 1, e a Duda atende a DiBox Distribuidora, nosso cliente nº 2. A sua empresa ganha a sua, com nome, voz e regras próprias.'],
  ['esteira','Workflow · siga um pedido','Esta é a Esteira de IA. Clique nos blocos para ler sua função e o último sinal. IO.ADS capta o contato, a atendente de IA conversa e o IO.ORD prepara o pedido.'],
  ['esteira','Workflow · quem confirma cada etapa?','O Bling registra o pedido e o estoque. Em IO.GOV, Telegram trata aprovações e Supabase guarda os eventos. Consulte o status de cada bloco antes de interpretar a operação.', 'bling'],
  ['bastidores','IO.AGT · Como a conversa entra','A Nuvem IO. nasceu de uma dificuldade do atacado: seguir a mesma venda entre anúncios, conversas, estoque e pagamento. Aqui você abre os nós de um fluxo de exemplo no n8n. A mensagem chega, a atendente de IA responde e a equipe é avisada quando precisa.', 'entrada'],
  ['bastidores','IO.ORD · Antes de criar o pedido','O motor de pedidos recebe um carrinho confirmado. Siga as duas saídas de “Tem estoque?”. Só com o item reservado o fluxo chega à criação do pedido na loja. Sem estoque, ele sugere outro produto.', 'pedido'],
  ['bastidores','IO.ERP · O que entra na receita','O aviso de pagamento chega, é conferido e encontra o pedido no ERP. Só pagamento confirmado entra na receita e libera a separação. O que não foi pago fica como pendente.', 'financeiro'],
  ['bastidores','IO.GOV · Como a conferência evita furos','De tempos em tempos, este fluxo compara o ERP com a Central. Se um pedido mudou, o registro é corrigido sozinho. Assim o painel continua batendo com a operação.', 'conciliar'],
  ['atendimento','Quando assumir uma conversa','Veja a fila, o tempo médio de resposta e o histórico. Um alerta de gargalo indica quem está esperando além do prazo. Assumir no Chatwoot abre a caixa da equipe no produto.'],
  ['trafego','Google Ads, Meta Ads e GA4','Compare investimento, cliques e vendas atribuídas por fonte. GA4 mede a navegação. Se houver uma venda paga vinculada a uma campanha Meta, a tabela abaixo identifica o pedido.'],
  ['marketplaces','Onde a empresa vende','Compare faturamento, pedidos e ticket médio por canal. Cada cartão informa a situação da conexão. Adicionar um canal permite planejar a integração.'],
  ['marketplaces','Como ativar um módulo','O menu indica quais módulos estão ligados. Use a chave acima dos cartões para experimentar desativar e reativar este módulo na demonstração. As preferências valem só nesta visita.'],
  ['financeiro','Quanto entrou e quanto sobrou','Leia, em ordem, valor bruto, taxas, frete e repasse. Depois confira as margens. Um traço indica que a fonte ainda precisa fornecer algum valor para o cálculo.'],
  ['estoque','Quanto posso vender?','Localize o SKU e o depósito. Compare o saldo físico com o disponível antes de prometer os kits. As últimas colunas mostram o alerta, a confirmação da baixa e a atualização.'],
  ['saude','Como investigar um alerta','Procure a integração, leia o status e a hora do último sinal. Consulte as sincronizações e a conferência da referência IO- no Bling. Ausência de sinal pede verificação.']
];

// ===== IO. oficial: vai até o que está explicando, fala e muda de expressão =====
const ioAlvos = ['#period','.panel.chart','#eq-dio','#eq-io','#eq-comercial','.flow-map','.flow-details','.abas-fluxo','.mapa-janela','.mapa-janela','.mapa-janela','#content .metrics','#content .table-wrap','.channel-grid','#content .module','#content .metrics','#content .table-wrap','#content .table-wrap'];
// Passeio da moldura: em cada passo ela percorre estes itens, um por um, e termina no conjunto
const ioPasseios = {
  0:['#content .metric, #content .panel','#content .metrics'], 1:['.panel.chart, #content .panel:last-child','.panel.chart'], 5:['.flow-row','.flow-map'],
  11:['#content .metric, #content .panel','#content .metrics'], 12:['#content .panel:nth-child(2) tbody tr','#content .table-wrap'],
  13:['.channel-grid>*','.channel-grid'], 15:['#content .metric','#content .metrics'],
  16:['#content tbody tr','#content .table-wrap'], 17:['#content .panel:first-child tbody tr','#content .table-wrap'] };
const ioHumor = ['feliz','neutra','feliz','piscadinha','feliz','processando','neutra','processando','processando','neutra','processando','alerta','neutra','feliz','piscadinha','feliz','neutra','alerta'];
const ioEl = byId('io'), ioFoco = byId('io-foco'), balao = document.querySelector('.guia');
const ioCalmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
let ioAlvo = null, ioDigita;
function ioHumorSet(h){ ioEl.className = 'io ' + h + (ioEl.classList.contains('falando') ? ' falando' : ''); }
// O texto é dito em frases curtas, uma de cada vez: o balão fica pequeno e nada é cortado.
function ioFrases(texto){
  const partes = [];
  for (let f of texto.split(/(?<=[.!?])\s+(?=[A-ZÀ-Ú“"])/)) {
    while (f.length > 112) {
      const meio = f.slice(40, 112), corte = 40 + (Math.max(meio.lastIndexOf(', '), meio.lastIndexOf(': ')) + 1 || meio.lastIndexOf(' '));
      partes.push(f.slice(0, corte).trim()); f = f.slice(corte).trim();
    }
    const antes = partes.at(-1);
    if (antes && /[.!?”"]$/.test(antes) && antes.length + f.length < 104) partes[partes.length-1] = antes + ' ' + f; else partes.push(f);
  }
  return partes;
}
let ioFrase;
function ioFalar(texto){
  const p = byId('guia-fala'), frases = ioFrases(texto), tempo = Math.max(3200, Math.min(6000, 15400 / frases.length)); let n = 0;
  clearInterval(ioDigita); clearTimeout(ioFrase); ioEl.classList.remove('falando');
  const dizer = ()=>{
    const t = frases[n++ % frases.length]; clearInterval(ioDigita);
    if (frases.length > 1) ioFrase = setTimeout(dizer, tempo);
    if (ioCalmo) { p.textContent = t; return; }
    p.innerHTML = '<span class="ja"></span><span class="falta"></span>';
    const ja = p.firstChild, falta = p.lastChild; falta.textContent = t;
    let i = 0; ioEl.classList.add('falando');
    ioDigita = setInterval(()=>{ i += 2; ja.textContent = t.slice(0,i); falta.textContent = t.slice(i); if (i >= t.length) { clearInterval(ioDigita); p.textContent = t; ioEl.classList.remove('falando'); } }, 24);
  };
  dizer();
}
// A IO. voa solta num espaço reservado no alto e o balão sai ao lado dela, então nada cobre o conteúdo.
// A cada módulo ela atravessa a tela e o balão troca de lado junto.
const palco = document.querySelector('.palco');
const ioModulos = [...new Set(lessons.map(l=>l[0]))];
function ioLado(lado){
  if (balao.dataset.lado === lado) return;
  balao.dataset.lado = lado;
  balao.classList.remove('surge'); void balao.offsetWidth; balao.classList.add('surge');
}
function ioAltura(){ const h = palco.offsetHeight + 6; document.documentElement.style.setProperty('--guia-h', h + 'px'); return h; }
function ioPosicionar(){
  const vh = innerHeight, p = palco.getBoundingClientRect(), q = balao.getBoundingClientRect();
  ioAltura(); palco.classList.toggle('grudado', p.top <= 1);
  let r = ioAlvo && ioAlvo.isConnected ? ioAlvo.getBoundingClientRect() : null;
  if (r && (r.bottom < p.bottom + 20 || r.top > vh - 40)) r = null;
  if (r) { const t = Math.max(r.top - 6, p.bottom - 4); ioFoco.classList.add('on'); Object.assign(ioFoco.style,{left:(r.left-6)+'px',top:t+'px',width:(r.width+12)+'px',height:Math.max(0,Math.min(r.bottom+6,vh-4)-t)+'px'}); }
  else ioFoco.classList.remove('on');
  const casa = ioCasa(); balao.style.setProperty('--bico', (casa.y - q.top) + 'px');
}

// ===== Voo livre da IO. =====
// Ela fala ao lado do balão, sai voando até o que explica, pousa na borda dos cartões e continua circulando.
let ioRumo = 'casa', ioPasso = null;
const ioVoo = {x:null, y:0, vx:0, vy:0, e:1, r:0, t:0, rastro:0};
function ioCasa(){
  const q = balao.getBoundingClientRect(), L = ioEl.offsetWidth, vao = innerWidth <= 740 ? 12 : 30, dir = balao.dataset.lado === 'direita';
  return { x: dir ? q.right + vao + L/2 : q.left - vao - L/2, y: q.top + Math.max(innerWidth <= 740 ? 32 : 44, Math.min(q.height/2, innerWidth <= 740 ? 40 : 90)), e: 1 };
}
function ioDestino(){
  const casa = ioCasa(); if (ioRumo === 'casa' || ioCalmo || (ioRumo === 'outro' && innerWidth <= 740)) return casa;
  const p = palco.getBoundingClientRect(), q = balao.getBoundingClientRect(), L = ioEl.offsetWidth, e = innerWidth <= 740 ? .8 : .72, m = L * e;
  if (ioRumo === 'outro') return { x: balao.dataset.lado === 'direita' ? q.left - m*.9 : q.right + m*.9, y: q.top + q.height*.55, e: .9 };
  if (ioRumo.startsWith('volta')) {                          // passeio largo: atravessa a tela, sobe e desce
    const c = document.querySelector('main').getBoundingClientRect(), alto = p.bottom + m*.7, baixo = innerHeight - m*.6, k = ioRumo.slice(5);
    return { x: k === '0' || k === '3' ? c.right - m*.8 : c.left + m*.8, y: k === '0' || k === '2' ? baixo : alto, e };
  }
  const b = ioAlvo && ioAlvo.isConnected ? ioAlvo.getBoundingClientRect() : null; if (!b) return casa;
  const topo = Math.max(b.top, p.bottom), base = Math.min(b.bottom, innerHeight - 8); if (base - topo < 20) return casa;
  const lado = ioAlvo.tagName === 'TR' && ioRumo === 'pouso' ? 'meio' : ioRumo, meio = (topo + base)/2;
  if (lado === 'meio') return { x: b.right + m*.1, y: meio, e };
  if (lado === 'esquerda') return { x: b.left + m*.5, y: topo - m*.2, e };
  if (lado === 'baixo') return { x: b.right - m*.6, y: base - m*.1, e };
  return { x: b.right - m*.6, y: topo - m*.2, e };            // pousada na borda de cima
}
function ioVoar(rumo){
  ioRumo = rumo; const d = ioDestino(), v = ioVoo; if (v.x === null) return;
  const dx = d.x - v.x, dy = d.y - v.y, lado = Math.random() < .5 ? 1 : -1;     // cada voo faz uma curva diferente
  v.vx += -dy * 1.9 * lado; v.vy += dx * 1.4 * (dx * lado > 0 ? -1 : 1) - 110;
}
(function ioLaco(agora){
  requestAnimationFrame(ioLaco); if (!agora) return;
  if (cenaAtual || document.hidden) { ioVoo.t = agora; return; }
  const v = ioVoo, dt = Math.min(.034, (agora - v.t)/1000 || .016); v.t = agora;
  const d = ioDestino(), L = ioEl.offsetWidth, H = ioEl.offsetHeight, s = agora/1000;
  if (v.x === null || ioCalmo) { v.x = d.x; v.y = d.y; v.vx = v.vy = 0; }
  const ax = d.x + Math.sin(s*1.15)*17 + Math.sin(s*2.3)*5, ay = d.y + Math.sin(s*1.7 + 1)*15;
  if (!ioCalmo) {
    v.vx += ((ax - v.x)*17 - v.vx*5.6)*dt; v.vy += ((ay - v.y)*17 - v.vy*5.6)*dt;
    v.x += v.vx*dt; v.y += v.vy*dt;
    v.x = Math.max(L*.42, Math.min(innerWidth - L*.42, v.x)); v.y = Math.max(H*.4, Math.min(innerHeight - H*.35, v.y));
  }
  v.e += (d.e - v.e)*Math.min(1, dt*4); v.r += (Math.max(-20, Math.min(20, v.vx*.035)) - v.r)*Math.min(1, dt*7);
  ioEl.style.transform = `translate(${v.x - L/2}px,${v.y - H*.43}px) rotate(${v.r}deg) scale(${v.e})`;
  const longe = Math.hypot(v.x - ioCasa().x, v.y - ioCasa().y) > L*.7; balao.classList.toggle('sozinho', longe);
  if (!ioCalmo && Math.hypot(v.vx, v.vy) > 330 && agora - v.rastro > 60) { v.rastro = agora;
    const f = element('i',null,'io-rastro io-rastro-livre'), t = 5 + Math.random()*8; f.style.cssText = `left:${v.x + (Math.random()-.5)*30}px;top:${v.y + (Math.random()-.5)*30}px;width:${t}px;height:${t}px;${Math.random()<.45?'background:#c4f3ff':''}`; palco.append(f); setTimeout(()=>f.remove(),1100); }
})(0);
// sem passeio marcado, ela segue circulando em volta do assunto e volta para conversar
let ioVoltas = 0;
(function ioCircular(){
  setTimeout(()=>{
    if (!ioCalmo && !ioPasso && !cenaAtual && !ioEl.classList.contains('falando')) {
      const lugares = innerWidth <= 740 ? ['pouso','esquerda','baixo','casa'] : ['pouso','outro','meio','esquerda','baixo','casa'];
      ioVoar(lugares[ioVoltas++ % lugares.length]);
    }
    ioCircular();
  }, 2400 + Math.random()*1300);
})();
// O passeio tem duas fases. 1) Guiado: percorre os itens do passo, rolando a página se precisar.
// 2) Livre: circula sem parar pelo que estiver na tela, e acompanha a pessoa quando ela rola.
const ioItens = '#period,#content .metric,#content .panel:not(.flow-map):not(.engenharia),.flow-row,#content .module,.equipe-visual,.zap,.equipe-pontos li,.persona,.equipe-expressoes,.abas-fluxo,.faixa-marcas,.mapa-janela';
let ioRolaAte = 0;
function ioRolar(d){ ioRolaAte = performance.now() + 1100; scrollTo({ top: Math.max(0, scrollY + d), behavior: ioCalmo ? 'auto' : 'smooth' }); }
function ioParar(){ clearTimeout(ioPasso); ioPasso = null; ioFoco.classList.remove('passeando'); }
function ioFocar(el, rumo){ ioAlvo = el; ioFoco.classList.add('passeando'); ioPosicionar(); ioVoar(rumo); }
function ioNaTela(){
  const teto = palco.getBoundingClientRect().bottom - 12, piso = innerHeight + 6;
  const todos = [...document.querySelectorAll(ioItens)].map(el=>({el, r:el.getBoundingClientRect()})).filter(o=>o.r.height > 0);
  const inteiros = todos.filter(o=>o.r.top >= teto && o.r.bottom <= piso);
  const grandes = todos.filter(o=>!inteiros.includes(o) && Math.min(o.r.bottom,piso) - Math.max(o.r.top,teto) > Math.min(o.r.height*.6,(piso-teto)*.45));
  return [...inteiros, ...grandes].sort((x,y)=>Math.max(x.r.top,teto) - Math.max(y.r.top,teto) || x.r.left - y.r.left).map(o=>o.el);
}
let ioSaltos = 0;
function ioSeguir(){
  clearTimeout(ioPasso);
  const ir = ()=>{
    ioPasso = setTimeout(ir, 1600);
    if (cenaAtual || document.hidden) return;
    if (++ioSaltos % 4 === 0) return ioVoar('volta' + (ioSaltos/4) % 4);
    const lista = ioNaTela(); if (!lista.length) return;
    const k = lista.indexOf(ioAlvo);
    if (k === lista.length-1 && k > 0 && ioRumo === 'pouso' && ioSaltos % 2) return ioVoar(innerWidth > 740 ? 'outro' : 'casa');   // fim da volta: passa no balão
    if (lista.length === 1 && k === 0) { const l = ['meio','baixo','pouso']; return ioVoar(l[(l.indexOf(ioRumo)+1) % 3]); }   // só um quadro na tela: ela passeia em volta dele
    ioFocar(lista[(k+1) % lista.length], 'pouso');
  };
  ioPasso = setTimeout(ir, 450);
}
function ioPassear(index){
  ioParar();
  const roteiro = ioPasseios[index];
  const total = roteiro ? Math.min(10, document.querySelectorAll(roteiro[0]).length) : 0;
  if (!total) { ioPasso = setTimeout(ioSeguir, 2200); return; }
  const pausa = Math.min(1900, 13200 / total); let k = 0;
  const ir = ()=>{
    if (cenaAtual) { ioPasso = setTimeout(ir, 1000); return; }
    const el = document.querySelectorAll(roteiro[0])[k++];
    if (!el || k > total) return ioSeguir();
    const r = el.getBoundingClientRect(), teto = ioAltura() + 10;
    const d = r.top < teto ? r.top - teto : Math.min(r.top - teto, Math.max(0, r.bottom - innerHeight + 18));
    if (Math.abs(d) > 4) ioRolar(d);
    ioFocar(el, 'pouso'); ioPasso = setTimeout(ir, pausa);
  };
  ioPasso = setTimeout(ir, 1500);
}
// mouse sobre um quadro: a moldura vai para ele na hora, a IO. vai junto e o passeio espera
let ioMao = -1e9, ioMaoX = -1, ioMaoY = -1;
const ioComMouse = ()=> performance.now() - ioMao < 3500;
addEventListener('mousemove', e=>{
  if (e.clientX === ioMaoX && e.clientY === ioMaoY) return;   // página rolando sob o mouse parado não conta
  ioMaoX = e.clientX; ioMaoY = e.clientY; if (cenaAtual || !e.target.closest) return;
  const el = e.target.closest(ioItens); if (!el) { ioFoco.classList.remove('mao'); return; }
  ioMao = performance.now(); if (el === ioAlvo && ioFoco.classList.contains('mao')) return;
  clearTimeout(ioPasso); ioFoco.classList.add('mao'); ioFocar(el, 'pouso');
  ioPasso = setTimeout(function volta(){ if (ioComMouse()) ioPasso = setTimeout(volta, 600); else { ioFoco.classList.remove('mao'); ioSeguir(); } }, 3500);
}, {passive:true});
// a pessoa rolou (roda, dedo, teclado ou barra): a moldura vai para o que ela está vendo
let ioRolou;
function ioPessoaRolou(){ if (cenaAtual) return; clearTimeout(ioPasso); ioPasso = 1; clearTimeout(ioRolou); ioRolou = setTimeout(ioSeguir, 260); }
for (const ev of ['wheel','touchmove']) addEventListener(ev, e=>{ if (!e.ctrlKey && !(e.target.closest && e.target.closest('.sidebar,.mapa-janela'))) { ioRolaAte = 0; ioPessoaRolou(); } }, {passive:true});
addEventListener('scroll', ()=>{ if (performance.now() > ioRolaAte) ioPessoaRolou(); }, {passive:true});
function ioIr(index, scroll){
  ioHumorSet(ioHumor[index] || 'neutra');
  ioLado(ioModulos.indexOf(lessons[index][0]) % 2 ? 'direita' : 'esquerda');
  ioAlvo = document.querySelector(ioAlvos[index]) || byId('content');
  if (scroll) {
    const falta = ioAlvo.getBoundingClientRect().top - ioAltura() - 14;
    if (Math.abs(falta) > 20) ioRolar(falta); else ioRolaAte = performance.now() + 700;
    // imagens que carregam no caminho empurram a página: confere a posição uma vez
    const alvo = ioAlvo; setTimeout(()=>{ if (ioAlvo !== alvo || cenaAtual || !alvo.isConnected) return; const d = alvo.getBoundingClientRect().top - ioAltura() - 14; if (d > 40 && d < innerHeight * 1.5) ioRolar(d); }, 1100);
  }
  ioPosicionar(); setTimeout(ioPosicionar, scroll ? 450 : 30);
  ioVoltas = 0; ioVoar('casa'); ioPassear(index);
}
function ioFim(){ ioParar(); ioVoar('casa'); ioPasso = setTimeout(ioSeguir, 6000); ioAlvo = null; ioHumorSet('comemorando'); ioPosicionar(); }
let ioRaf; addEventListener('scroll', ()=>{ cancelAnimationFrame(ioRaf); ioRaf = requestAnimationFrame(ioPosicionar); }, {passive:true});
addEventListener('resize', ioPosicionar);
new ResizeObserver(()=>ioPosicionar()).observe(palco);

// ===== Menu lateral: recolhe para uma barra só de ícones e lembra a escolha =====
const recolher = byId('recolher');
function menuRecolhido(sim){
  document.querySelector('.layout').classList.toggle('recolhido', sim);
  recolher.setAttribute('aria-expanded', !sim);
  recolher.title = sim ? 'Abrir menu' : 'Recolher menu'; recolher.setAttribute('aria-label', recolher.title);
}
let menuSalvo = false; try { menuSalvo = localStorage.getItem('menu-recolhido') === '1'; } catch {}
menuRecolhido(menuSalvo);
recolher.onclick = ()=>{ const sim = !document.querySelector('.layout').classList.contains('recolhido'); menuRecolhido(sim); try { localStorage.setItem('menu-recolhido', sim ? '1' : '0'); } catch {} };
// com a barra recolhida, o nome do módulo aparece ao passar o mouse
menu.addEventListener('mouseover', e=>{ const b = e.target.closest('.nav-item'); if (b) b.title = document.querySelector('.recolhido') ? b.children[1].textContent : ''; });
setInterval(()=>{ if (ioCalmo || /processando|comemorando/.test(ioEl.className)) return; ioEl.classList.add('piscando'); setTimeout(()=>ioEl.classList.remove('piscando'),140); }, 3800);

let position = 0;
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let timer;
const partner = new URLSearchParams(location.search).get('empresa')?.trim().slice(0,64);
function present(index, scroll=true) {
  clearTimeout(timer);
  position = index;
  const [key,title,speech,node] = lessons[index];
  current = key;
  if (key === 'esteira') pipelineSelection = node || 'google_ads';
  if (key === 'bastidores') mapaAtual = node || 'entrada';
  render();
  byId('guia-titulo').textContent = title;
  ioFalar(index===0 && partner ? 'Olá, '+partner+'! '+speech : speech);
  byId('passo').textContent = (index+1)+' / '+lessons.length;
  byId('anterior').disabled = index === 0;
  byId('proximo').textContent = index === lessons.length-1 ? 'Concluir' : 'Avançar';
  byId('pausa').textContent = playing ? 'Pausar' : 'Retomar';
  ioIr(index, scroll);
  if(playing) timer = setTimeout(function segue(){ if (ioComMouse()) { timer = setTimeout(segue, 1500); return; } index+1<lessons.length ? present(index+1) : finish(); },16000);
}
function finish() {
  clearTimeout(timer);
  playing=false;
  byId('guia-titulo').textContent='O painel é seu.';
  ioFalar('Esse foi o tour! Explore qualquer módulo à vontade. Quer a Nuvem IO. na sua empresa? É só usar o botão "Quero na minha empresa", lá no alto.');
  ioFim();
  byId('pausa').textContent='Rever tour';
  byId('proximo').hidden=true;
}
function go(index) { byId('proximo').hidden=false; present(index); }
byId('pausa').onclick=()=>{
  if(byId('proximo').hidden){playing=true;go(0);return;}
  playing=!playing;present(position,false);
};
byId('anterior').onclick=()=>go(Math.max(0,position-1));
byId('proximo').onclick=()=>position+1===lessons.length ? finish() : go(position+1);
menu.addEventListener('click',e=>{
  const key=e.target.closest('[data-key]')?.dataset.key;
  if(!key)return;
  playing=false;
  go(lessons.findIndex(s=>s[0]===key));
});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden && playing){playing=false;present(position,false);}
});
const abrirBastidores = location.hash === '#workflow';
if (abrirBastidores) playing = false;
present(abrirBastidores ? lessons.findIndex(step => step[0] === 'bastidores') : 0,false);

// ===== Marca nos textos: como nos logos, a última letra e o ponto ficam em laranja (Nuvem IO., Nuvem Go., DIO. e IO.) =====
// Códigos de módulo (IO.ADS, IO.ORD...), botões, conversas e legendas dos vídeos ficam de fora.
const marcaRegra = /(?<![A-Za-zÀ-ú])(Nuvem I|Nuvem G|DI|I)(O\.|o\.)(?![A-Z])/g;
function marcar(raiz){
  const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, n => {
    marcaRegra.lastIndex = 0;
    return !n.parentElement.closest('.marca,.falta,.ja,button,select,option,script,style,svg,canvas,.msg,.cena-legenda') && marcaRegra.test(n.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP; });
  const nos = []; while (w.nextNode()) nos.push(w.currentNode);
  for (const n of nos) {
    const f = document.createElement('span'); f.className = 'marca-texto'; let i = 0;
    for (const m of n.data.matchAll(marcaRegra)) { f.append(n.data.slice(i, m.index) + m[1]); f.append(element('span', m[2], 'marca')); i = m.index + m[0].length; }
    f.append(n.data.slice(i)); n.replaceWith(f);
  }
}
// Assinatura da família Nuvem nos títulos grandes: última letra e ponto em laranja, como nos logos e no slogan "a um Clique."
function assinar(h){
  const n = h.firstChild; if (!n || n.nodeType !== 3) return;
  const t = n.data.trimEnd(); if (!/[a-zà-ú]$/i.test(t)) return;
  const f = document.createElement('span'); f.className = 'marca-texto';
  const k = t.endsWith('n8n') ? 0 : 1; // n8n é marca de terceiro: só o ponto fica laranja
  f.append(t.slice(0, t.length-k), element('span', t.slice(t.length-k)+'.', 'marca')); n.replaceWith(f, ' ');
}
function identidade(){ marcar(document.body); document.querySelectorAll('#title,.equipe-texto h2').forEach(assinar); }
identidade();
let ioMarcaEspera; new MutationObserver(ms=>{ if (ioMarcaEspera || ms.every(m=>m.target.closest && m.target.closest('.zap-audios,.equipe-visual,.ja,.falta,#io,.palco>.io-rastro'))) return; ioMarcaEspera = setTimeout(()=>{ ioMarcaEspera = 0; identidade(); }, 0); }).observe(document.querySelector('.workspace'), {childList:true, subtree:true});
// n8n é marca: continua em minúsculas mesmo dentro do menu em maiúsculas
menu.querySelectorAll('.nav-item span:nth-child(2)').forEach(s=>{ if (s.textContent.endsWith('n8n')) { s.textContent = s.textContent.slice(0,-3); s.append(element('span','n8n','caixa-normal')); } });
