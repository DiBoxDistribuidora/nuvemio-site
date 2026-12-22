const { sections, trafficSources, summarize } = (() => {
const sections = [
  { key:'executiva', label:'Visão executiva', icon:'▦' },
  { key:'equipe', label:'Equipe de IA', icon:'☺' },
  { key:'esteira', label:'Esteira de IA ao vivo', icon:'⤳' },
  { key:'bastidores', label:'Workflow técnico · n8n', icon:'⌘' },
  { key:'atendimento', label:'Central WhatsApp', icon:'◉' },
  { key:'trafego', label:'Tráfego pago e site', icon:'↗', optional:true },
  { key:'marketplaces', label:'Hub de marketplaces', icon:'◇', optional:true },
  { key:'financeiro', label:'Financeiro', icon:'▤', optional:true },
  { key:'estoque', label:'Estoque físico e kits', icon:'▧', optional:true },
  { key:'saude', label:'Saúde das automações', icon:'⌁' }
];

const integer = value => Number.isSafeInteger(value) ? value : null;
const date = value => typeof value === 'string' && Number.isFinite(Date.parse(value)) ? value : null;
const label = value => typeof value === 'string' ? value.trim().slice(0,120) : '';
const sum = (rows, field) => !rows.length || rows.some(row => row[field] === null)
  ? null : integer(rows.reduce((total,row) => total + row[field],0));
const divide = (count,total) => count === null || total === null || total <= 0 ? null : count / total;
const trafficSources = {google_ads:'Google Ads',meta_ads:'Meta Ads',ga4:'GA4',site_proprio:'Site próprio'};
const salesChannels = {site_proprio:'Site próprio',mercado_livre:'Mercado Livre',shopee:'Shopee',tiktok:'TikTok Shop',amazon:'Amazon'};
const pipelineOrigins = new Set(['google_ads','meta_ads','ga4','leads','whatsapp','chatwoot','agente_ia','carrinho','m19','pedidos_dibox','loja','bling','olist','telegram','supabase','n8n']);
const nuvemGoHealthServices = [
  ['n8n','monitor_n8n'], ['n8n','alerta_n8n'],
  ['bling','consulta_bling'], ['bling','processamento_financeiro'], ['bling','webhook_bling'],
  ['whatsapp','chatwoot_caixa_165178']
];

function trend(entries, name, read) {
  const groups = new Map();
  const calendar = new Intl.DateTimeFormat('sv-SE',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'America/Sao_Paulo'});
  for (const row of entries) {
    const timestamp = date(row.ocorrido_em);
    if (!timestamp) continue;
    const day = calendar.format(new Date(timestamp));
    if (!groups.has(day)) groups.set(day,[]);
    groups.get(day).push({value:read(row.dados)});
  }
  return {name,points:[...groups.entries()].sort(([a],[b])=>a.localeCompare(b))
    .map(([day,parts])=>({day,value:sum(parts,'value')})).filter(point=>point.value !== null)};
}

function settlement(values) {
  const gross = integer(values.bruto_centavos);
  const fees = integer(values.taxas_centavos);
  const refunds = integer(values.estornos_centavos);
  const chargebacks = integer(values.chargebacks_centavos);
  const credits = integer(values.creditos_centavos);
  const cost = integer(values.custo_centavos);
  const freight = integer(values.logistica_centavos);
  const operating = integer(values.despesas_operacionais_centavos);
  const taxes = integer(values.impostos_centavos);
  const net = [gross,fees,refunds,chargebacks,credits].every(value => value !== null)
    ? integer(gross - fees - refunds - chargebacks + credits) : null;
  const margin = [net,cost,freight].every(value => value !== null) ? integer(net - cost - freight) : null;
  const netProfit = [margin,operating,taxes].every(value=>value !== null) ? integer(margin-operating-taxes) : null;
  return {gross,fees,freight,net,margin,netProfit};
}

function summarize(raw, tenant) {
  const sourceRows = Array.isArray(raw.fontes) ? raw.fontes : [];
  const limited = sourceRows.length > 1000;
  const rows = sourceRows.slice(0,1000).filter(row => row && row.dados && typeof row.dados === 'object');
  const get = (module, origin) => rows.filter(row => row.modulo === module && row.origem === origin);
  const financeRows = get('financeiro',tenant.erpKey);
  const paid = [...new Map(financeRows.filter(row=>row.dados.status === 'pago' && label(row.dados.pedido_erp))
    .reverse().map(row=>[label(row.dados.pedido_erp),row])).values()];
  const settlements = financeRows.filter(row=>row.dados.status === 'conciliado').map(row=>settlement(row.dados));
  const campaignNames = new Map();
  for (const row of rows.filter(row=>row.modulo === 'atribuicao' && Object.hasOwn(trafficSources,row.origem))) {
    const order = label(row.dados.pedido_erp);
    const campaign = label(row.dados.campanha_id);
    if (!order || !campaign || row.dados.erp !== tenant.erpKey) continue;
    if (!campaignNames.has(order)) campaignNames.set(order,new Map());
    campaignNames.get(order).set(row.origem + ':' + campaign,{
      source:row.origem,name:label(row.dados.campanha_nome) || campaign
    });
  }
  const linkedSales = new Map();
  const sentOrders = new Set();
  const invalidOrders = new Set();
  for (const row of financeRows) {
    const order = label(row.dados.pedido_erp);
    if (tenant.erpKey === 'bling' && order && row.dados.confirmado_erp === true) {
      const reference = label(row.dados.referencia_integracao);
      if (reference.startsWith('NG-') && reference.length > 3) sentOrders.add(order);
      else if (reference) invalidOrders.add(order);
    }
    const campaigns = campaignNames.get(order);
    if (!order || row.dados.status !== 'pago' || campaigns?.size !== 1 || linkedSales.has(order)) continue;
    const campaign = campaigns.values().next().value;
    linkedSales.set(order,{order,campaign:campaign.name,source:campaign.source,gross:integer(row.dados.bruto_centavos)});
  }
  const ads = Object.fromEntries(Object.keys(trafficSources).map(origin=>{
    const entries = get('trafego',origin);
    const metrics = entries.map(row=>({
      spend:integer(row.dados.gasto_centavos),clicks:integer(row.dados.cliques),sessions:integer(row.dados.sessoes),
      impressions:integer(row.dados.impressoes),leads:integer(row.dados.leads)
    }));
    const sales = [...linkedSales.values()].filter(sale=>sale.source === origin);
    return [origin,{
      spend:sum(metrics,'spend'),clicks:sum(metrics,'clicks'),sessions:sum(metrics,'sessions'),
      impressions:sum(metrics,'impressions'),leads:sum(metrics,'leads'),sales:sales.length || null,gross:sum(sales,'gross')
    }];
  }));
  const channelSources = new Set(Object.keys(salesChannels));
  for (const row of rows) {
    if (row.modulo === 'marketplaces' && /^canal_[a-z0-9_]{1,32}$/.test(row.origem)) channelSources.add(row.origem);
  }
  const marketplaces = Object.fromEntries([...channelSources].map(origin=>{
    const entries = get('marketplaces',origin);
    const orders = entries.map(row=>({count:integer(row.dados.pedidos),gross:integer(row.dados.faturamento_centavos)}));
    const status = entries[0]?.dados.status;
    return [origin,{name:salesChannels[origin] ?? (label(entries[0]?.dados.canal_nome) || origin),
      count:sum(orders,'count'),gross:sum(orders,'gross'),last:date(entries[0]?.ocorrido_em),status:label(status)}];
  }));
  const stock = new Map();
  for (const row of get('estoque',tenant.erpKey)) {
    const sku = label(row.dados.sku);
    const unit = label(row.dados.deposito);
    const balance = integer(row.dados.estoque_fisico);
    const key = JSON.stringify([sku,unit]);
    if (sku && balance !== null && !stock.has(key)) {
      stock.set(key,{sku,unit,balance,at:date(row.ocorrido_em),category:label(row.dados.categoria),
        minimum:integer(row.dados.estoque_minimo),kit:integer(row.dados.kit_unidades),
        available:integer(row.dados.estoque_disponivel),control:row.dados.baixa_sem_duplicidade === true});
    }
  }
  const queue = get('atendimento',tenant.source)[0];
  const healthRecord = row=>({origin:row.origem,state:['ok','atencao','erro','pausado','rascunho'].includes(row.dados.status)
    ? row.dados.status : null,at:date(row.ocorrido_em),service:label(row.dados.servico)});
  const signals = Object.fromEntries([...pipelineOrigins].filter(origin=>origin !== 'bling' && origin !== 'olist' || origin === tenant.erpKey)
    .flatMap(origin=>get('saude',origin).slice(0,1).map(row=>[origin,healthRecord(row)])));
  const latestByService = new Map();
  if (tenant.erpKey === 'bling') {
    for (const row of rows) {
      if (row.modulo !== 'saude' || !['n8n','bling','whatsapp'].includes(row.origem)) continue;
      const record = {...healthRecord(row),evidence:label(row.dados.evidencia)};
      const key = JSON.stringify([record.origin,record.service]);
      const previous = latestByService.get(key);
      if (!previous || (record.at && (!previous.at || Date.parse(record.at) > Date.parse(previous.at)))) {
        latestByService.set(key,record);
      }
    }
  }
  const healthByService = tenant.erpKey === 'bling' ? nuvemGoHealthServices.map(([origin,service])=>{
    const key = JSON.stringify([origin,service]);
    const record = latestByService.get(key);
    latestByService.delete(key);
    return record ?? {origin,service};
  }) : [];
  healthByService.push(...latestByService.values());
  const leadEntries = get('trafego','leads');
  const leadMetrics = leadEntries.map(row=>({total:integer(row.dados.leads),qualified:integer(row.dados.leads_qualificados)}));
  const knownStatuses = new Set(['pago','pendente','cancelado','estornado','fechado']);
  const hasOrderState = row => knownStatuses.has(row.dados.status) && Boolean(label(row.dados.pedido_erp));
  const completeOrders = !limited && financeRows.some(hasOrderState) &&
    financeRows.every(row => row.dados.status === 'conciliado' || hasOrderState(row));
  const paidCount = paid.length || (completeOrders ? 0 : null);
  const paidGross = paidCount === 0 ? 0 : sum(paid.map(row=>({value:integer(row.dados.bruto_centavos)})),'value');
  const paidMedia = [ads.google_ads,ads.meta_ads];
  const history = get('atendimento',tenant.source).slice(0,8).flatMap(row=>{
    const event = label(row.dados.tipo_evento);
    return event ? [{event,at:date(row.ocorrido_em)}] : [];
  });
  const series = [trend(paid,'Faturamento pago',values=>integer(values.bruto_centavos)),
    trend(rows.filter(row=>row.modulo === 'trafego' && ['google_ads','meta_ads'].includes(row.origem)),
      'Investimento',values=>integer(values.gasto_centavos))];
  return {
    limited, readAt:date(raw.lido_em),
    atendimento:{conversations:integer(raw.atendimento?.conversas),inbound:integer(raw.atendimento?.recebidas),
      outbound:integer(raw.atendimento?.enviadas),last:date(raw.atendimento?.ultimo),
      waiting:integer(queue?.dados.aguardando),overSla:integer(queue?.dados.fora_sla),sla:integer(queue?.dados.sla_minutos),
      queueAt:date(queue?.ocorrido_em),active:integer(queue?.dados.conversas_ativas),
      responseSeconds:integer(queue?.dados.tempo_resposta_ia_segundos),history},
    ads, marketplaces, paid:paidCount, paidGross, series,
    leads:{total:sum(leadMetrics,'total'),qualified:sum(leadMetrics,'qualified')},
    closed:[...new Set(financeRows.filter(row=>['fechado','pago','conciliado'].includes(row.dados.status))
      .map(row=>label(row.dados.pedido_erp)).filter(Boolean))].length || null,
    traffic:{spend:sum(paidMedia,'spend'),clicks:sum(paidMedia,'clicks'),impressions:sum(paidMedia,'impressions'),
      leads:sum(paidMedia,'leads'),sales:sum(paidMedia,'sales'),gross:sum(paidMedia,'gross')},
    finance:{gross:sum(settlements,'gross'),net:sum(settlements,'net'),margin:sum(settlements,'margin'),
      fees:sum(settlements,'fees'),freight:sum(settlements,'freight'),netProfit:sum(settlements,'netProfit')},
    attribution:[...linkedSales.values()].slice(0,50), attributionTotal:linkedSales.size,
    bling:{valid:sentOrders.size,invalid:invalidOrders.size},
    stock:[...stock.values()].slice(0,100), stockTotal:stock.size, signals,
    health:[signals.n8n ?? {origin:'n8n'},signals[tenant.erpKey] ?? {origin:tenant.erpKey},signals.whatsapp ?? {origin:'whatsapp'}],
    healthByService,
    syncLog:rows.filter(row=>row.modulo === 'saude' && Object.hasOwn(signals,row.origem)).slice(0,12).map(healthRecord)
  };
}

return { sections, trafficSources, summarize };
})();
const { pipeline, chart } = (() => {
const time = new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'short',timeZone:'America/Sao_Paulo'});
const ageLimit = 30 * 60 * 1000;
const states = {ok:'Em operação',atencao:'Atenção',erro:'Falha',pausado:'Pausado',rascunho:'Rascunho'};
function el(tag,text,className) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function pipeline(container,tenant,id,result,selected,onSelect) {
  const go = id === 'nuvemgo';
  const data = result.data;
  const live = result.mode === 'live';
  const lanes = [
    ['IO.ADS · Captação e mídia',[
      ['google_ads','Google Ads','Campanhas de busca e Shopping podem direcionar para a loja ou para o atendimento.'],
      ['meta_ads','Meta Ads','Anúncios podem iniciar conversas ou levar ao checkout. A atribuição até o pagamento depende de vínculo confirmado.'],
      ['ga4','GA4','Mede visitas e eventos do site ao longo da jornada de captação.'],
      ['leads','Entrada de leads','Recebe e identifica leads para qualificação ou encaminha o cliente à compra direta.']
    ]],
    ['Atendimento WhatsApp',[
      ['whatsapp','WhatsApp Business','Canal da empresa • ' + tenant.phone + '.'],
      ['chatwoot','Chatwoot','Recebe mensagens nesta caixa. Um atendente pode assumir a conversa.'],
      ['agente_ia',go ? 'IO.AGT // Dandara' : 'IO.AGT // Duda','Qualifica o atendimento e transfere exceções para a equipe.']
    ]],
    ['IO.ORD · Fechamento e conversor de pedidos',[
      ['carrinho','Fechamento de carrinho','Consolida o pedido e verifica as condições comerciais.'],
      [go ? 'm19' : 'pedidos_dibox',go ? 'Motor n8n · M19' : 'Motor n8n · DiBox',go
        ? 'Usa a referência NG- e a reserva do estoque. A publicação depende do T01.'
        : 'O fluxo da DiBox encaminha pedidos ao Olist e registra sinais de sincronização.'],
      ['loja',go ? 'Nuvemshop' : 'Loja virtual',go ? 'O checkout direto também pode gerar um pedido para integração com o Bling.' : 'O canal de venda usa seu checkout e encaminha o pedido ao ERP.']
    ]],
    ['IO.ERP · Sincronização do ERP',[
      [tenant.erpKey,tenant.erp,go ? 'Registra o pedido, valida NG- quando a referência chega ao ERP e atualiza a posição de estoque.' : 'Registra os pedidos exclusivos da DiBox e fornece estoque e repasses.']
    ]],
    ['IO.GOV · Governança, Telegram e telemetria ao vivo',[
      ['telegram','Aprovações Telegram','Decisões acima do limite seguem para aprovação humana. Recusas e bloqueios são registrados.'],
      ['supabase','Registro Supabase','Eventos e resultados são registrados com o escopo da empresa.'],
      ['painel','Painel Nuvem IO.','Os indicadores são consultados periodicamente pela função privada da empresa.']
    ]]
  ];
  const known = go ? {agente_ia:'Desligada até T01',m19:'Rascunho até T01',loja:'Fechada até T01'} : {};
  const status = key => {
    if (known[key]) return {label:known[key],state:'atencao'};
    if (live && ['painel','supabase'].includes(key) && data.readAt) return {label:'Ao vivo',state:'ok',at:data.readAt};
    const now = Date.now();
    const isFresh = signal => live && signal.at && Math.abs(now - Date.parse(signal.at)) <= ageLimit;
    const services = go ? (data.healthByService ?? []).filter(row=>row.origin === key && row.state && isFresh(row)) : [];
    const signal = services.find(row=>row.state === 'erro')
      ?? services.find(row=>row.state === 'atencao') ?? data.signals[key];
    if (signal?.state) {
      const fresh = isFresh(signal);
      if (fresh) return {label:states[signal.state],state:signal.state,at:signal.at};
      return {label:'Último sinal',at:signal.at};
    }
    if (['chatwoot','whatsapp'].includes(key) && (data.atendimento.inbound ?? 0) > 0) {
      return {label:'Eventos registrados',at:data.atendimento.last};
    }
    return {label:'Sem sinal'};
  };
  const map = el('div',null,'panel flow-map');
  const detail = el('section',null,'panel flow-details');
  detail.setAttribute('aria-live','polite');
  const graph = el('div',null,'flow');
  const nodes = new Map();
  const badge = signal => {
    const item = el('span',signal.label,'tag');
    if (signal.state) item.dataset.state = signal.state;
    return item;
  };
  const display = key => {
    const chosen = nodes.get(key) ?? nodes.values().next().value;
    for (const [nodeKey,node] of nodes) node.button.setAttribute('aria-pressed',String(nodeKey === chosen.key));
    detail.replaceChildren(el('h2',chosen.name),badge(chosen.signal),el('p',chosen.description,'empty'));
    if (chosen.signal.at) detail.append(el('p','Último registro · ' + time.format(new Date(chosen.signal.at)),'empty'));
  };
  for (const [title,steps] of lanes) {
    const lane = el('section',null,'flow-lane');
    lane.append(el('h2',title));
    const row = el('div',null,'flow-row');
    steps.forEach(([key,name,description],index)=>{
      const signal = status(key);
      if (index && steps[0][0] !== 'google_ads') {
        const previous = status(steps[index-1][0]);
        const wire = el('span',null,signal.state === 'ok' && previous.state === 'ok' ? 'flow-wire active' : 'flow-wire');
        wire.setAttribute('aria-hidden','true');
        row.append(wire);
      }
      const button = el('button',null,'flow-node');
      button.type = 'button';
      button.append(el('strong',name),badge(signal));
      const brandKey = {google_ads:'googleads',meta_ads:'meta',ga4:'ga4',whatsapp:'whatsapp',chatwoot:'chatwoot',m19:'n8n',loja:'nuvemshop',bling:'bling',telegram:'telegram',supabase:'supabase'}[key];
      if (brandKey) button.firstElementChild.prepend(iconeMarca(brandKey));
      button.addEventListener('click',()=>{ onSelect(key); display(key); });
      nodes.set(key,{key,name,description,signal,button});
      row.append(button);
    });
    lane.append(row);
    map.append(lane);
  }
  const branches = el('details',null,'flow-branches');
  branches.append(el('summary','Ramificações de compra e aprovação'),
    el('p','Compra direta passa pelo checkout da loja. Marketplaces usam o checkout do próprio canal. Revenda a prazo exige análise humana e crédito aprovado quando aplicável.','empty'),
    el('p','A validação no n8n encaminha ações permitidas, pede decisão humana ou registra bloqueio. A decisão e o resultado voltam à Central.','empty'));
  map.append(branches);
  display(selected);
  graph.append(map,detail);
  container.append(graph);
}

function chart(container,title,series,format,number,selection,onSelect) {
  const section = el('section',null,'panel chart');
  section.append(el('h2',title));
  const available = series.filter(item=>item.points.length);
  if (!available.length) {
    section.append(el('p','Sem registros no período.','empty'));
    container.append(section);
    return;
  }
  const controls = el('div',null,'chart-controls');
  const viewport = el('canvas');
  viewport.tabIndex = 0;
  viewport.setAttribute('aria-label','Gráfico de evolução. Use as setas para consultar as datas.');
  const readout = el('p',null,'chart-readout');
  section.append(controls,viewport,readout);
  container.append(section);
  let active = available.find(item=>item.name === selection) ?? available[0];
  let pointIndex = active.points.length - 1;
  const context = viewport.getContext('2d');
  const xPadding = 11;
  function draw() {
    const width = viewport.clientWidth;
    const height = viewport.clientHeight;
    if (!width || !height) return;
    const ratio = window.devicePixelRatio || 1;
    viewport.width = width * ratio;
    viewport.height = height * ratio;
    context.scale(ratio,ratio);
    const points = active.points;
    const values = points.map(point=>point.value);
    const min = Math.min(0,...values);
    const max = Math.max(0,...values);
    const interval = max - min || 1;
    const start = Date.parse(points[0].day);
    const span = Date.parse(points.at(-1).day) - start || 1;
    const xs = points.map(point=>points.length === 1 ? width / 2 : xPadding + (width - 2*xPadding) * (Date.parse(point.day) - start) / span);
    const ys = values.map(value=>16 + (height - 42) * (1 - (value-min)/interval));
    const accent = getComputedStyle(document.body).getPropertyValue('--accent').trim();
    context.strokeStyle = '#ffffff21';
    for (const offset of [24,68,112,156,198]) {
      context.beginPath();context.moveTo(xPadding,offset);context.lineTo(width-xPadding,offset);context.stroke();
    }
    const path = new Path2D();
    xs.forEach((x,index)=>index ? path.lineTo(x,ys[index]) : path.moveTo(x,ys[index]));
    const area = new Path2D(path);
    area.lineTo(xs.at(-1),height-16);area.lineTo(xs[0],height-16);area.closePath();
    const gradient = context.createLinearGradient(0,0,0,height);
    gradient.addColorStop(0,accent+'66');gradient.addColorStop(1,accent+'00');
    context.fillStyle = gradient;context.fill(area);
    context.strokeStyle = accent;context.lineWidth = 2;context.shadowColor = accent;context.shadowBlur = 12;context.stroke(path);
    context.beginPath();context.arc(xs[pointIndex],ys[pointIndex],4,0,Math.PI*2);context.fillStyle = '#fff';context.fill();
    const point = points[pointIndex];
    const prior = points[pointIndex-1]?.value;
    const change = prior > 0 ? ' · ' + number.format((point.value - prior) / prior) + ' contra o ponto anterior' : '';
    readout.textContent = point.day.split('-').reverse().join('/') + ' · ' + format(point.value) + change;
  }
  for (const item of available) {
    const button = el('button',item.name,'button');
    button.type = 'button';
    button.setAttribute('aria-pressed',String(active === item));
    button.addEventListener('click',()=>{
      active = item;
      onSelect(item.name);
      pointIndex = item.points.length-1;
      for (const child of controls.children) child.setAttribute('aria-pressed',String(child === button));
      draw();
    });
    controls.append(button);
  }
  viewport.addEventListener('pointermove',event=>{
    const points = active.points;
    if (points.length < 2) return;
    const start = Date.parse(points[0].day);
    const finish = Date.parse(points.at(-1).day);
    const x = Math.max(0,Math.min(1,(event.offsetX-xPadding)/(viewport.clientWidth-2*xPadding)));
    const target = start + (finish-start)*x;
    pointIndex = points.reduce((best,point,index)=>
      Math.abs(Date.parse(point.day)-target) < Math.abs(Date.parse(points[best].day)-target) ? index : best,0);
    draw();
  });
  viewport.addEventListener('keydown',event=>{
    if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    pointIndex = Math.max(0,Math.min(active.points.length-1,pointIndex + (event.key === 'ArrowRight' ? 1 : -1)));
    draw();
  });
  draw();
  const resize = new ResizeObserver(()=>{
    if (!section.isConnected) resize.disconnect();
    else draw();
  });
  resize.observe(viewport);
  return ()=>resize.disconnect();
}

return { pipeline, chart };
})();
const id = 'nuvemgo';
const tenant = {name:'Nuvem Go.',erp:'Bling',erpKey:'bling',source:'demo',phone:'canal de demonstração',logo:'logo-nuvem-go.svg'};

const divide = (count,total) => count == null || total == null || total <= 0 ? null : count / total;
const byId = key => document.getElementById(key);
const menu = byId('menu');
const content = byId('content');
const notice = byId('notice');
const start = byId('start');
const end = byId('end');
const environment = byId('environment');
const number = new Intl.NumberFormat('pt-BR');
const currency = new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
const time = new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'short',timeZone:'America/Sao_Paulo'});
const value = input => input == null ? '—' : number.format(input);
const money = input => input == null ? '—' : currency.format(input / 100);
const stamp = input => input == null ? '—' : time.format(new Date(input));
const states = {ok:'Operante',atencao:'Atenção',erro:'Falha informada',pausado:'Pausado',rascunho:'Rascunho'};
const healthServiceLabels = {
  monitor_n8n:'Monitor n8n', alerta_n8n:'Alertas de falha',
  consulta_bling:'Consulta ao Bling', processamento_financeiro:'Processamento financeiro',
  webhook_bling:'Webhook nativo do Bling', chatwoot_caixa_165178:'Recebimento no Chatwoot'
};
const percent = new Intl.NumberFormat('pt-BR',{style:'percent',maximumFractionDigits:1});
const pct = input=>input == null ? '—' : percent.format(input);
const roas = input=>input == null ? '—' : number.format(Math.round(input*100)/100) + '×';
const descriptions = {
  executiva:'Pedidos pagos, atendimento e sinais da operação.',
  equipe:'DIO., IO. e as personas do Comercial: quem trabalha por você em cada canal.',
  esteira:'Da captação ao pedido pago, com os pontos de decisão e os sinais de cada integração.',
  atendimento:'Mensagens da caixa da empresa, fila e acesso ao atendimento humano.',
  trafego:'Google Ads, GA4 e Meta Ads com acompanhamento de vendas atribuídas.',
  marketplaces:'Operação por canal de venda.',
  financeiro:'Recebimentos conciliados, repasse líquido e margem.',
  estoque:'Saldo físico informado pelo ERP da empresa.',
  saude:'Últimos sinais publicados pelo n8n e pelo ERP.'
};
let dashboard;
let current = 'executiva';
let requestId = 0;
let pipelineSelection = 'whatsapp';
let chartSelection;
let disposeView;
let chartDemo = false;
const plannedChannels = new Map();
document.body.dataset.tenant = id;
document.title = 'Nuvem IO. | Inteligência Operacional';
byId('account').textContent = tenant.name;
byId('logo').src = 'assets/' + tenant.logo;
byId('logo').alt = tenant.name;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function metrics(...items) {
  const grid = element('div',null,'metrics');
  for (const [name,amount,detail] of items) {
    const card = element('article',null,'metric');
    card.append(element('h2',name),element('strong',amount));
    if (detail) card.append(element('p',detail));
    grid.append(card);
  }
  content.append(grid);
}

function table(title, columns, rows, empty) {
  const panel = element('section',null,'panel');
  panel.append(element('h2',title));
  if (!rows.length) {
    panel.append(element('p',empty,'empty'));
  } else {
    const scroller = element('div',null,'table-wrap');
    const grid = element('table');
    const headers = element('thead');
    const heading = element('tr');
    columns.forEach(column=>{
      const cell = element('th',column);
      cell.scope = 'col';
      heading.append(cell);
    });
    headers.append(heading);
    const body = element('tbody');
    rows.forEach(row=>{
      const line = element('tr');
      row.forEach(cell=>line.append(element('td',cell)));
      body.append(line);
    });
    grid.append(headers,body);
    scroller.append(grid);
    panel.append(scroller);
  }
  content.append(panel);
}

function actionBox(title, body, link) {
  const panel = element('section',null,'panel');
  panel.append(element('h2',title),element('p',body,'empty'));
  if (link) panel.append(link);
  content.append(panel);
}

function toggle(section, enabled) {
  const panel = element('section',null,'module');
  const title = element('label',enabled ? 'Módulo ligado' : 'Desativado / Disponível para ativação');
  const input = element('input');
  input.type = 'checkbox';
  input.checked = enabled;
  input.setAttribute('aria-label','Ativar ' + section.label);
  title.prepend(input);
  panel.append(title);
  if (dashboard.mode === 'preview') panel.append(element('small','Preferência desta prévia'));
  input.addEventListener('change', () => {
    dashboard.toggles[section.key] = input.checked;
    render();
  });
  content.append(panel);
}

function render() {
  disposeView?.();
  disposeView = undefined;
  if (typeof pararVoz === 'function') pararVoz();
  const section = sections.find(item=>item.key === current);
  byId('title').textContent = section.label;
  byId('subtitle').textContent = descriptions[current];
  for (const button of menu.children) {
    const selected = button.dataset.key === current;
    button.classList.toggle('selected',selected);
    if (selected) button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
    const status = button.querySelector('.menu-status');
    if (status) { const ligado = !!dashboard?.toggles[button.dataset.key]; status.textContent = ligado ? 'Ligado' : 'Desativado'; status.title = 'Módulo '+status.textContent.toLowerCase(); status.classList.toggle('on', ligado); }
  }
  content.replaceChildren();
  if (!dashboard) return;
  if (section.optional) {
    const enabled = dashboard.toggles[current] === true;
    toggle(section,enabled);
    if (!enabled) return;
  }
  const data = dashboard.data;
  const chat = data.atendimento;

  switch (current) {
    case 'bastidores':
      mostrarBastidores(content);
      break;
    case 'equipe':
      mostrarEquipe(content);
      break;
    case 'executiva': {
      metrics(['Faturamento pago',money(data.paidGross),tenant.erp],['Pedidos fechados',value(data.closed),tenant.erp],
        ['Leads captados',value(data.leads.total),value(data.leads.qualified) + ' qualificados pela IA'],
        ['Investimento em tráfego',money(data.traffic.spend),'Google Ads e Meta Ads'],
        ['ROAS real',roas(divide(data.traffic.gross,data.traffic.spend)),'Receita paga atribuída / investimento'],
        ['Ticket médio',money(divide(data.paidGross,data.paid)),tenant.erp],
        ['Repasse líquido',money(data.finance.net),tenant.erp]);
      let series = data.series;
      if (dashboard.mode === 'preview' && !series.some(item=>item.points.length)) {
        const demo = element('button',chartDemo ? 'Ocultar gráfico de demonstração' : 'Ver gráfico de demonstração','button');
        demo.type = 'button';
        demo.addEventListener('click',()=>{ chartDemo = !chartDemo; render(); });
        actionBox('Evolução','Explore o gráfico com valores fictícios em modo demonstração.',demo);
        if (chartDemo) series = [
          {name:'Receita fictícia',points:[18000,25000,21500,41600,46300,43900,58500].map((amount,index)=>({day:'2026-12-0'+(index+1),value:amount}))},
          {name:'Investimento fictício',points:[6100,6900,7200,7100,9500,10000,11000].map((amount,index)=>({day:'2026-12-0'+(index+1),value:amount}))}
        ];
      }
      disposeView = chart(content,chartDemo ? 'Evolução de demonstração' : 'Evolução no período',series,money,percent,
        chartSelection,selection=>{ chartSelection = selection; });
      table('Sinais da operação',['Fonte','Última informação'],[
        ['Atendimento',stamp(chat.last)],...data.health.map(row=>[sourceLabel(row.origin),stamp(row.at)])
      ]);
      break;
    }
    case 'esteira':
      pipeline(content,tenant,id,dashboard,pipelineSelection,key=>{ pipelineSelection = key; });
      break;
    case 'atendimento': {
      metrics(['Conversas ativas',value(chat.active)],['Tempo médio de resposta da IA',chat.responseSeconds == null ? '—' : value(chat.responseSeconds) + ' s'],
        ['Conversas no período',value(chat.conversations)],['Mensagens recebidas',value(chat.inbound)],['Mensagens enviadas',value(chat.outbound)]);
      const link = element('a','Assumir no Chatwoot','button');
      link.href = '#fila';
      link.addEventListener('click', event => {
        event.preventDefault();
        notice.hidden = false;
        notice.textContent = 'Demonstração: no painel contratado, este botão abre a caixa autorizada no Chatwoot.';
      });
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const queue = chat.overSla == null ? 'Aguardando dados da fila de atendimento.'
        : chat.overSla + ' conversas acima do SLA. Fila ' + value(chat.waiting) + ' • SLA ' + value(chat.sla) + ' min • ' + stamp(chat.queueAt);
      actionBox(chat.overSla > 0 ? 'Alerta de gargalo' : 'Atendimento humano',queue,link);
      table('Histórico recente',['Evento','Em'],chat.history.map(row=>[row.event,stamp(row.at)]),'Sem eventos detalhados no período.');
      break;
    }
    case 'trafego': {
      const entries = Object.entries(trafficSources).map(([source,name])=>[name,data.ads[source]]);
      entries.unshift(['Consolidado · mídia paga',data.traffic]);
      table('Desempenho por fonte',['Fonte','Impressões','Cliques','CTR','Sessões','Leads','CPL','Investimento','Vendas atribuídas','ROAS'],
        entries.map(([name,row])=>[name,value(row.impressions),value(row.clicks),pct(divide(row.clicks,row.impressions)),
          value(row.sessions),value(row.leads),money(divide(row.spend,row.leads)),money(row.spend),value(row.sales),
          roas(divide(row.gross,row.spend))]));
      table('Meta Ads até a venda paga',['Pedido no ' + tenant.erp,'Campanha vinculada','Venda bruta'],
        data.attribution.filter(row=>row.source === 'meta_ads').map(row=>[row.order,row.campaign,money(row.gross)]),
        'Aguardando pedidos pagos com vínculo confirmado a uma campanha.');
      if (data.attributionTotal > data.attribution.length) actionBox('Vendas rastreadas',data.attributionTotal + ' vendas com campanha no período. A tabela exibe as primeiras 50.');
      break;
    }
    case 'marketplaces': {
      const grid = element('div',null,'channel-grid');
      const channels = [...Object.values(data.marketplaces),...plannedChannels.values()];
      for (const row of channels) {
        const card = element('article',null,'panel');
        const status = element('span',states[row.status] ?? (row.last ? 'Dados recebidos' : 'Sem conexão confirmada'),'tag');
        if (row.status && Object.hasOwn(states,row.status)) status.dataset.state = row.status;
        card.append(element('h2',row.name),status,element('p','Faturamento · ' + money(row.gross)),
          element('p','Pedidos · ' + value(row.count)),element('p','Ticket médio · ' + money(divide(row.gross ?? null,row.count ?? null))));
        grid.append(card);
        const brandKey = {'Mercado Livre':'mercadolivre','Shopee':'shopee','Amazon':'amazon','TikTok Shop':'tiktok','Site próprio':'framer'}[row.name];
        if(brandKey) card.querySelector('h2').prepend(iconeMarca(brandKey));
      }
      content.append(grid);
      const add = element('button','+ Adicionar novo canal / marketplace','button');
      add.type = 'button';
      add.addEventListener('click',()=>{
        const name = window.prompt('Nome do canal a incluir nesta sessão');
        if (!name?.trim()) return;
        const trimmed = name.trim().slice(0,80);
        if (!channels.some(row=>row.name.toLocaleLowerCase('pt-BR') === trimmed.toLocaleLowerCase('pt-BR'))) {
          plannedChannels.set(trimmed,{name:trimmed});
          render();
        }
      });
      actionBox('Novos canais','Inclua um canal para planejar a conexão. O conector é configurado à parte.',add);
      break;
    }
    case 'financeiro':
      metrics(['Faturamento bruto conciliado',money(data.finance.gross),tenant.erp],['Taxas de plataforma e gateway',money(data.finance.fees)],
        ['Frete e logística',money(data.finance.freight)],['Repasse líquido real',money(data.finance.net),tenant.erp],
        ['Margem de contribuição',money(data.finance.margin),'Após custo e logística'],
        ['Margem líquida',pct(divide(data.finance.netProfit,data.finance.gross)),'Após despesas operacionais e impostos']);
      if (data.finance.net === null || data.finance.margin === null) actionBox('Conciliação','Aguardando todos os valores necessários do ' + tenant.erp + ' para calcular repasse e margem.');
      break;
    case 'estoque':
      table('Estoque físico • ' + tenant.erp,['Categoria','SKU','Kit','Depósito','Físico','Disponível','Alerta','Baixa única','Atualizado em'],
        data.stock.map(row=>[row.category || '—',row.sku,value(row.kit),row.unit || '—',value(row.balance),
          value(row.available),row.balance <= 0 ? 'Ruptura' : row.minimum !== null && row.balance <= row.minimum ? 'Estoque mínimo' : '—',
          row.control ? 'Confirmada' : '—',stamp(row.at)]),
        'Aguardando posições de estoque físico informadas pelo ' + tenant.erp + '.');
      if (data.stockTotal > data.stock.length) actionBox('Posições no período',data.stockTotal + ' posições. A tabela exibe as primeiras 100.');
      break;
    case 'saude':
      if (id === 'nuvemgo' && data.healthByService?.length) {
        table('Sinais das integrações',['Integração','Serviço','Status','Último sinal','Evidência'],data.healthByService.map(row=>[
          sourceLabel(row.origin),Object.hasOwn(healthServiceLabels,row.service) ? healthServiceLabels[row.service] : row.service || '—',
          states[row.state] ?? 'Aguardando sinal',stamp(row.at),row.evidence || '—'
        ]));
      } else {
        table('Sinais das integrações',['Integração','Status','Último sinal'],data.health.map(row=>[
          sourceLabel(row.origin),states[row.state] ?? 'Aguardando sinal',stamp(row.at)
        ]));
      }
      table('Últimas sincronizações',['Origem','Fluxo','Status','Data'],data.syncLog.map(row=>[
        sourceLabel(row.origin),row.service || '—',states[row.state] ?? '—',stamp(row.at)
      ]),'Sem sincronizações registradas no período.');
      if (tenant.erpKey === 'bling') {
        const counts = data.bling;
        actionBox('Prefixo NG- no Bling',counts.valid || counts.invalid
          ? counts.valid + ' pedidos confirmados com NG- • ' + counts.invalid + ' com divergência registrada.'
          : 'Aguardando confirmação de pedido com a referência no Bling.');
      }
      break;
  }
}

function sourceLabel(origin) {
  return {n8n:'n8n',whatsapp:'WhatsApp',chatwoot:'Chatwoot',agente_ia:id === 'nuvemgo' ? 'Dandara' : 'Duda',
    telegram:'Telegram',supabase:'Supabase',m19:'M19',loja:'Loja virtual',carrinho:'Carrinho',leads:'Leads',
    bling:'Bling',olist:'Olist',pedidos_dibox:'Pedidos DiBox',...trafficSources}[origin] ?? origin;
}

for (const section of sections) {
  const button = element('button',null,'nav-item');
  button.type = 'button';
  button.dataset.key = section.key;
  const icon = element('span',section.icon,'nav-icon');
  icon.setAttribute('aria-hidden','true');
  button.append(icon,element('span',section.label));
  if (section.optional) button.append(element('span','Desativado','menu-status'));
  button.addEventListener('click',()=>{
    current = section.key;
    
    render();
  });
  menu.append(button);
}
