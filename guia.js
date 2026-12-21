const day = '2026-12-18';
const at = day + 'T13:44:00Z';
const records = [];
function record(modulo, origem, dados) {
  records.push({modulo, origem, dados, ocorrido_em:at});
}
record('trafego','google_ads',{gasto_centavos:4000,cliques:20,impressoes:800,leads:1});
record('trafego','meta_ads',{gasto_centavos:0,cliques:0,impressoes:0,leads:0});
record('trafego','leads',{leads:1,leads_qualificados:1});
record('atendimento','demo',{tipo_evento:'Cotação de dois kits preparada',conversas_ativas:1,aguardando:0,fora_sla:0,sla_minutos:5,tempo_resposta_ia_segundos:14});
record('financeiro','bling',{pedido_erp:'1042',status:'pago',bruto_centavos:80335,referencia_integracao:'NG-DEMO-1042',confirmado_erp:true});
record('financeiro','bling',{pedido_erp:'1042',status:'conciliado',bruto_centavos:80335,taxas_centavos:2000,estornos_centavos:0,chargebacks_centavos:0,creditos_centavos:0,custo_centavos:40000,logistica_centavos:5135,despesas_operacionais_centavos:3000,impostos_centavos:4000});
record('atribuicao','google_ads',{pedido_erp:'1042',erp:'bling',campanha_id:'demo',campanha_nome:'Kits de atacado'});
record('estoque','bling',{sku:'LEF-1032',categoria:'Kits',deposito:'Estoque SP',estoque_fisico:500,estoque_disponivel:480,kit_unidades:10,estoque_minimo:50,baixa_sem_duplicidade:true});
record('marketplaces','site_proprio',{pedidos:1,faturamento_centavos:80335,status:'ok'});
record('saude','n8n',{status:'ok',servico:'Demonstração da sincronização'});
const toggles = Object.fromEntries(sections.filter(s=>s.optional).map(s=>[s.key,true]));
start.value = day.slice(0,8)+'01';
end.value = day;
function loadExample() {
  const inPeriod = start.value <= day && end.value >= day;
  dashboard = {mode:'preview',toggles,data:summarize({
    lido_em:at,fontes:inPeriod ? records : [],
    atendimento:inPeriod ? {conversas:1,recebidas:2,enviadas:1,ultimo:at} : {}
  },tenant)};
  environment.textContent = 'Demonstração · dados fictícios';
  render();
}
byId('period').addEventListener('submit', event=>{
  event.preventDefault();
  if (start.value > end.value) { notice.hidden=false; notice.textContent='A data inicial deve anteceder a final.'; return; }
  notice.hidden=true;
  loadExample();
});
loadExample();
const lessons = [
  ['executiva','Como ler o painel','Comece pelo período no topo. Altere as datas e clique em Aplicar para filtrar as telas. Os exemplos estão em 18 de dezembro. Aqui você compara atendimento, mídia e pedidos pagos.'],
  ['executiva','Receita, retorno e tendência','Leia o faturamento junto com o investimento. O ROAS relaciona receita atribuída e gasto de mídia. Explore o gráfico e confira no fim da tela quando cada fonte informou dados.'],
  ['equipe','Conheça a equipe de IA','Agora conheça quem trabalha na operação. Cada canal tem um personagem com ficha oficial, o mesmo em todo lugar. Começo pelo DIO., o diretor de IA: ele fala com o dono pelo WhatsApp e só age com o seu “ok”.'],
  ['equipe','IO. · prazer, sou eu!','Essa sou eu, a IO.! Moro no painel, explico cada tela e aviso quando algo pede atenção. Repare na minha estrela: ela só pulsa quando há um alerta de verdade.'],
  ['equipe','Personas do Comercial','No WhatsApp comercial, a atendente vende no número da própria empresa. A Dandara atende a Nuvem Go. e a Duda atende a DiBox Distribuidora, nosso cliente nº 2, em piloto. A sua empresa ganha a sua, com nome, voz e regras próprias.'],
  ['esteira','Workflow · siga um pedido','Esta é a Esteira de IA. Clique nos blocos para ler sua função e o último sinal. IO.ADS capta o contato, a Dandara atende e o IO.ORD prepara o pedido.'],
  ['esteira','Workflow · quem confirma cada etapa?','O Bling registra o pedido e o estoque. Em IO.GOV, Telegram trata aprovações e Supabase guarda os eventos. Consulte o status de cada bloco antes de interpretar a operação.', 'bling'],
  ['bastidores','IO.AGT // Dandara · Como a conversa entra','A operação nasceu de uma dificuldade do atacado: seguir a mesma venda entre anúncios, conversas, estoque e pagamento. Aqui você pode abrir os nós do n8n. A entrada do Chatwoot verifica a assinatura e separa a cotação autorizada do registro da mensagem.', 'entrada'],
  ['bastidores','IO.ORD · Antes de criar o pedido','O M19 recebe um carrinho confirmado. Siga as duas saídas de “Reserva obtida?”. Só o ramo autorizado chega à criação do pedido pendente na Nuvemshop. O outro retorna a disputa pela reserva.', 'pedido'],
  ['bastidores','IO.ERP · O que entra na receita','A entrada do Bling valida a assinatura e enfileira o evento. Em outro ramo, o consumidor consulta o ERP e confere a loja antes de atualizar o financeiro. No T02 o pedido #101 foi cancelado. A receita paga ficou em zero.', 'financeiro'],
  ['bastidores','IO.GOV · Como a conciliação recupera alterações','Este fluxo complementar consulta o Bling a cada cinco minutos e recoloca os pedidos alterados na fila. Ele foi observado em execução. A chegada de um webhook nativo do Bling é uma verificação separada.', 'conciliar'],
  ['atendimento','Quando assumir uma conversa','Veja a fila, o tempo médio de resposta e o histórico. Um alerta de gargalo indica quem está esperando além do prazo. Assumir no Chatwoot abre a caixa da equipe no produto.'],
  ['trafego','Google Ads, Meta Ads e GA4','Compare investimento, cliques e vendas atribuídas por fonte. GA4 mede a navegação. Se houver uma venda paga vinculada a uma campanha Meta, a tabela abaixo identifica o pedido.'],
  ['marketplaces','Onde a empresa vende','Compare faturamento, pedidos e ticket médio por canal. Cada cartão informa a situação da conexão. Adicionar um canal permite planejar a integração.'],
  ['marketplaces','Como ativar um módulo','O menu indica quais módulos estão ligados. Use a chave acima dos cartões para experimentar desativar e reativar este módulo na demonstração. As preferências valem só nesta visita.'],
  ['financeiro','Quanto entrou e quanto sobrou','Leia, em ordem, valor bruto, taxas, frete e repasse. Depois confira as margens. Um traço indica que a fonte ainda precisa fornecer algum valor para o cálculo.'],
  ['estoque','Quanto posso vender?','Localize o SKU e o depósito. Compare o saldo físico com o disponível antes de prometer os kits. As últimas colunas mostram o alerta, a confirmação da baixa e a atualização.'],
  ['saude','Como investigar um alerta','Procure a integração, leia o status e a hora do último sinal. Consulte as sincronizações e a conferência do prefixo NG- no Bling. Ausência de sinal pede verificação.']
];

// ===== IO. oficial: vai até o que está explicando, fala e muda de expressão =====
const ioAlvos = ['#period','.panel.chart','#eq-dio','#eq-io','#eq-comercial','.flow-map','.flow-details','.abas-fluxo','.mapa-janela','.mapa-janela','.mapa-janela','#content .metrics','#content .table-wrap','.channel-grid','#content .module','#content .metrics','#content .table-wrap','#content .table-wrap'];
const ioHumor = ['feliz','neutra','feliz','piscadinha','feliz','processando','neutra','processando','processando','neutra','processando','alerta','neutra','feliz','piscadinha','feliz','neutra','alerta'];
const ioEl = byId('io'), ioFoco = byId('io-foco'), balao = document.querySelector('.guia');
const ioCalmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
let ioAlvo = null, ioDigita, ioX = null;
function ioHumorSet(h){ ioEl.className = 'io ' + h + (ioEl.classList.contains('falando') ? ' falando' : ''); }
function ioFalar(texto){
  const p = byId('guia-fala'); clearInterval(ioDigita);
  if (ioCalmo) { p.textContent = texto; return; }
  // o balão já nasce no tamanho final: o texto que falta fica invisível ocupando o espaço
  p.innerHTML = '<span class="ja"></span><span class="falta"></span>';
  const ja = p.firstChild, falta = p.lastChild;
  falta.textContent = texto;
  let i = 0; ioEl.classList.add('falando');
  ioDigita = setInterval(()=>{ i += 2; ja.textContent = texto.slice(0,i); falta.textContent = texto.slice(i); if (i >= texto.length) { clearInterval(ioDigita); p.textContent = texto; ioEl.classList.remove('falando'); } }, 24);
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
  const vh = innerHeight, p = palco.getBoundingClientRect(), q = balao.getBoundingClientRect(), largura = ioEl.offsetWidth, celular = innerWidth <= 740;
  ioAltura(); palco.classList.toggle('grudado', p.top <= 1);
  let r = ioAlvo && ioAlvo.isConnected ? ioAlvo.getBoundingClientRect() : null;
  if (r && (r.bottom < p.bottom + 20 || r.top > vh - 40)) r = null;
  if (r) { const t = Math.max(r.top - 6, p.bottom - 4); ioFoco.classList.add('on'); Object.assign(ioFoco.style,{left:(r.left-6)+'px',top:t+'px',width:(r.width+12)+'px',height:Math.max(0,Math.min(r.bottom+6,vh-4)-t)+'px'}); }
  else ioFoco.classList.remove('on');
  const vao = celular ? 12 : 30, dir = balao.dataset.lado === 'direita';
  const x = dir ? balao.offsetLeft + balao.offsetWidth + vao : balao.offsetLeft - largura - vao;
  const y = balao.offsetTop + Math.max(celular ? 8 : 0, Math.min(celular ? 14 : 60, (balao.offsetHeight - ioEl.offsetHeight) / 2));
  balao.style.setProperty('--bico', (y - balao.offsetTop + largura * 0.42) + 'px');
  if (ioX !== null && Math.abs(ioX - x) > 40 && !ioCalmo) { ioEl.style.setProperty('--inclina', (x > ioX ? 8 : -8) + 'deg'); ioEl.style.setProperty('--deriva', (x > ioX ? -22 : 22) + 'px'); ioEl.classList.add('voando'); clearTimeout(ioEl._t); ioEl._t = setTimeout(()=>ioEl.classList.remove('voando'), 900); }
  ioX = x; ioEl.style.left = x + 'px'; ioEl.style.top = y + 'px';
}
function ioIr(index, scroll){
  ioHumorSet(ioHumor[index] || 'neutra');
  ioLado(ioModulos.indexOf(lessons[index][0]) % 2 ? 'direita' : 'esquerda');
  ioAlvo = document.querySelector(ioAlvos[index]) || byId('content');
  if (scroll) {
    const falta = ioAlvo.getBoundingClientRect().top - ioAltura() - 14;
    if (Math.abs(falta) > 20) scrollTo({ top: Math.max(0, scrollY + falta), behavior: ioCalmo ? 'auto' : 'smooth' });
    // imagens que carregam no caminho empurram a página: confere a posição uma vez
    const alvo = ioAlvo; setTimeout(()=>{ if (ioAlvo !== alvo || cenaAtual || !alvo.isConnected) return; const d = alvo.getBoundingClientRect().top - ioAltura() - 14; if (d > 40 && d < innerHeight * 1.5) scrollTo({ top: scrollY + d, behavior: ioCalmo ? 'auto' : 'smooth' }); }, 1100);
  }
  ioPosicionar(); setTimeout(ioPosicionar, scroll ? 450 : 30);
}
function ioFim(){ ioAlvo = null; ioHumorSet('comemorando'); ioPosicionar(); }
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
  if(playing) timer = setTimeout(()=>index+1<lessons.length ? present(index+1) : finish(),16000);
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
new MutationObserver(identidade).observe(document.querySelector('.workspace'), {childList:true, subtree:true});
// n8n é marca: continua em minúsculas mesmo dentro do menu em maiúsculas
menu.querySelectorAll('.nav-item span:nth-child(2)').forEach(s=>{ if (s.textContent.endsWith('n8n')) { s.textContent = s.textContent.slice(0,-3); s.append(element('span','n8n','caixa-normal')); } });
