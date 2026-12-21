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
function ioSobrepoe(a, r){
  if (!r) return 0;
  const w = Math.max(0, Math.min(a.r, r.right + 10) - Math.max(a.l, r.left - 10));
  const h = Math.max(0, Math.min(a.b, r.bottom + 10) - Math.max(a.t, r.top - 10));
  return w * h;
}
function ioPosicionar(){
  const vw = innerWidth, vh = innerHeight, celular = vw <= 740;
  const io = ioEl.offsetWidth || 132, ioH = io * 0.75;
  let r = ioAlvo && ioAlvo.isConnected ? ioAlvo.getBoundingClientRect() : null;
  if (r && (r.bottom < 60 || r.top > vh - 40)) r = null;
  if (r) { ioFoco.classList.add('on'); Object.assign(ioFoco.style,{left:(r.left-6)+'px',top:(r.top-6)+'px',width:(r.width+12)+'px',height:(Math.min(r.height,vh-r.top-10)+12)+'px'}); }
  else ioFoco.classList.remove('on');
  if (celular) { ioEl.style.left = (vw - io - 16) + 'px'; ioEl.style.top = Math.max(70, balao.getBoundingClientRect().top - ioEl.offsetHeight + 4) + 'px'; return; }
  const w = document.querySelector('.workspace').getBoundingClientRect();
  const bw = balao.offsetWidth, bh = balao.offsetHeight, gap = 22;
  const minX = w.left + 12, maxX = vw - bw - io * 0.45, minY = 84 + ioH, maxY = vh - bh - 14;
  const cx = v => Math.min(Math.max(v, minX), maxX), cy = v => Math.min(Math.max(v, minY), maxY);
  // posições candidatas do balão (a IO. fica em cima dele, no canto do lado do alvo)
  const cands = [];
  if (r) {
    cands.push({x: r.right + gap, y: r.top + ioH * 0.6, lado: 'esquerda'});
    cands.push({x: r.left - gap - bw, y: r.top + ioH * 0.6, lado: 'direita'});
    cands.push({x: r.right - bw, y: r.bottom + gap + ioH, lado: 'direita'});
    cands.push({x: r.left, y: r.bottom + gap + ioH, lado: 'esquerda'});
    cands.push({x: r.right - bw, y: r.top - gap - bh, lado: 'direita'});
    cands.push({x: maxX, y: maxY, lado: 'direita'});
    cands.push({x: minX, y: maxY, lado: 'esquerda'});
    cands.push({x: maxX, y: minY, lado: 'direita'});
  } else cands.push({x: w.left + (w.width - bw) / 2, y: vh * 0.38, lado: 'esquerda'});
  let melhor = null;
  cands.forEach((c, k) => {
    const x = cx(c.x), y = cy(c.y);
    const caixa = {l: x - io * 0.35, r: x + bw + io * 0.35, t: y - ioH - 10, b: y + bh};
    const nota = ioSobrepoe(caixa, r) * 10 + k * 400 + (r ? Math.hypot(x + bw/2 - (r.left + r.width/2), y - (r.top + r.height/2)) : 0);
    if (!melhor || nota < melhor.nota) melhor = {x, y, lado: c.lado, nota};
  });
  const bx = melhor.x, by = melhor.y;
  // IO. no canto de cima do balão, do lado voltado para o alvo
  const x = Math.min(Math.max(melhor.lado === 'esquerda' ? bx - io * 0.32 : bx + bw - io * 0.68, w.left + 4), vw - io * 1.15);
  const y = Math.max(64, by - ioH - 6);
  if (ioX !== null && Math.abs(ioX - x) > 40 && !ioCalmo) { ioEl.style.setProperty('--inclina', (x > ioX ? 8 : -8) + 'deg'); ioEl.style.setProperty('--deriva', (x > ioX ? -22 : 22) + 'px'); ioEl.classList.add('voando'); clearTimeout(ioEl._t); ioEl._t = setTimeout(()=>ioEl.classList.remove('voando'), 900); }
  ioX = x;
  ioEl.style.left = x + 'px'; ioEl.style.top = y + 'px';
  balao.dataset.lado = 'cima'; balao.style.left = bx + 'px'; balao.style.top = by + 'px';
}
function ioIr(index, scroll){
  ioHumorSet(ioHumor[index] || 'neutra');
  ioAlvo = document.querySelector(ioAlvos[index]) || byId('content');
  if (scroll) {
    const r = ioAlvo.getBoundingClientRect();
    const alvoTopo = (r.height > innerHeight * 0.5 && innerWidth > 740) ? Math.min(400, innerHeight * 0.45) : 140;
    if (Math.abs(r.top - alvoTopo) > 40) scrollTo({ top: Math.max(0, scrollY + r.top - alvoTopo), behavior: ioCalmo ? 'auto' : 'smooth' });
  }
  setTimeout(ioPosicionar, scroll ? 450 : 30);
}
function ioFim(){ ioAlvo = null; ioHumorSet('comemorando'); ioPosicionar(); }
let ioRaf; addEventListener('scroll', ()=>{ cancelAnimationFrame(ioRaf); ioRaf = requestAnimationFrame(ioPosicionar); }, {passive:true});
addEventListener('resize', ioPosicionar);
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
