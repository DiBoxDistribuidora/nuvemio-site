let mapaAtual = 'entrada';
const marcas = {
  n8n:'n8n',supabase:'Supabase',railway:'Railway',chatwoot:'Chatwoot',whatsapp:'WhatsApp Business',
  framer:'Framer',nuvemshop:'Nuvemshop',bling:'Bling',telegram:'Telegram',
  googleads:'Google Ads',meta:'Meta Ads',ga4:'Google Analytics 4',
  mercadolivre:'Mercado Livre',shopee:'Shopee',amazon:'Amazon',tiktok:'TikTok Shop'
};
function iconeMarca(key) {
  const icon = document.createElement('img');
  icon.className='icone-marca';
  icon.src='assets/marcas/'+key+'.png';
  icon.alt='';
  return icon;
}
function faixaMarcas(items) {
  const row=element('div',null,'faixa-marcas');
  for(const [key,role] of items){
    const item=element('div',null,'papel-marca');
    const label=element('span');
    label.append(element('strong',marcas[key]),element('small',role));
    item.append(iconeMarca(key),label);
    row.append(item);
  }
  return row;
}
const marcasDoFluxo={
  entrada:[['whatsapp','Canal do comprador'],['chatwoot','Evento da conversa'],['supabase','Registro do atendimento']],
  pedido:[['supabase','Reserva do carrinho'],['nuvemshop','Catálogo e criação do pedido'],['bling','Referência no ERP do teste']],
  financeiro:[['bling','Origem financeira'],['nuvemshop','Conferência do pagamento'],['supabase','Fila e registro financeiro']],
  conciliar:[['bling','Consulta de alterações'],['supabase','Fila privada']]
};
const roteirosTecnicos = {
  entrada:['IO.AGT // Dandara','Entrada do WhatsApp','O export de entrada termina a trilha T02 na conferência da cotação e do saldo. O acionamento histórico do M19 pertence à janela controlada do teste.'],
  pedido:['IO.ORD','Reserva e criação','M19 em rascunho após o teste. A referência NG-T02B8C1ECF91269 acompanhou o pedido #101 até a venda nº 2 no Bling.'],
  financeiro:['IO.ERP','Ingestão financeira','A assinatura foi ensaiada com uma sonda. O registro cancelado do #101 foi conferido no financeiro. A entrega nativa do webhook do Bling ainda carecia de confirmação.'],
  conciliar:['IO.GOV','Conciliação complementar','A consulta periódica ao Bling recupera IDs alterados e os devolve à fila privada. Na conferência histórica, o #101 permaneceu com uma única linha.']
};
const tiposNo = {if:'Decisão',code:'Transformação',postgres:'PostgreSQL',httpRequest:'Requisição HTTP',webhook:'Webhook',respondToWebhook:'Resposta HTTP',scheduleTrigger:'Agendamento',manualTrigger:'Início manual',executeWorkflowTrigger:'Subworkflow',crypto:'Assinatura'};
function mostrarBastidores(container) {
  const area = element('section',null,'panel engenharia');
  container.append(area);
  const mapa = mapasN8n[mapaAtual];
  const [agente,assunto,evidencia] = roteirosTecnicos[mapaAtual];
  byId('subtitle').textContent = 'Explore os nós e as conexões dos fluxos exportados da Nuvem Go.';
  const familia = element('p','IO.ADS · Captação e mídia  →  IO.AGT // Dandara · Atendimento  →  IO.ORD · Pedidos  →  IO.ERP · Bling  →  IO.GOV · Governança','familia');
  const tabs = element('div',null,'abas-fluxo');
  for(const [key,[sigla,nome]] of Object.entries(roteirosTecnicos)){
    const button = element('button',sigla+' · '+nome,'button');
    button.setAttribute('aria-pressed',String(key===mapaAtual));
    button.onclick=()=>{playing=false;go(lessons.findIndex(step=>step[0]==='bastidores' && step[3]===key));};
    tabs.append(button);
  }
  area.append(familia,tabs,element('h2',agente+' · '+assunto),element('p',mapa.name+' · '+mapa.nodes.length+' nós · '+mapa.edges.length+' conexões'));
  area.append(faixaMarcas([['n8n','Orquestra este workflow'],...marcasDoFluxo[mapaAtual]]));
  const detail = element('div',null,'detalhe-no');
  detail.setAttribute('aria-live','polite');
  const viewport = element('div',null,'mapa-janela');
  viewport.setAttribute('aria-label','Grafo do workflow, com rolagem horizontal');viewport.tabIndex=0;
  const board = element('div',null,'mapa-quadro');
  const minX=Math.min(...mapa.nodes.map(n=>n.x)),minY=Math.min(...mapa.nodes.map(n=>n.y));
  const coords=mapa.nodes.map(n=>({x:(n.x-minX)*.93+16,y:(n.y-minY)*.65+18}));
  const width=Math.max(...coords.map(p=>p.x))+182,height=Math.max(...coords.map(p=>p.y))+86;
  board.style.width=width+'px';board.style.height=height+'px';
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
  svg.setAttribute('width',width);svg.setAttribute('height',height);svg.setAttribute('aria-hidden','true');board.append(svg);
  for(const e of mapa.edges){
    const a=coords[e.from],b=coords[e.to],x=a.x+160,y=a.y+31,x2=b.x,y2=b.y+31;
    const path=document.createElementNS(ns,'path');
    path.setAttribute('d',`M${x} ${y} C${x+28} ${y},${x2-28} ${y2},${x2} ${y2} m-6 -4 6 4 -6 4`);svg.append(path);
  }
  const buttons=[];
  function select(index,focus=false){
    const n=mapa.nodes[index];
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    detail.replaceChildren(element('strong',n.name),element('p',(tiposNo[n.kind]||n.kind)+' · '+agente));
    const routes=mapa.edges.filter(e=>e.from===index);
    if(!routes.length)detail.append(element('span','Fim deste ramo.'));
    for(const edge of routes){
      const next=element('button',(n.kind==='if'?(edge.out===0?'Sim':'Não')+' → ':'Segue para → ')+mapa.nodes[edge.to].name,'button');
      next.onclick=()=>select(edge.to,true);detail.append(next);
    }
    if(focus){viewport.scrollLeft=Math.max(0,coords[index].x-24);buttons[index].focus({preventScroll:true});}
  }
  mapa.nodes.forEach((n,index)=>{
    const b=element('button',null,'no-n8n');b.style.left=coords[index].x+'px';b.style.top=coords[index].y+'px';
    b.append(element('small',tiposNo[n.kind]||n.kind),element('strong',n.name));
    b.onclick=()=>select(index);board.append(b);buttons.push(b);
  });
  viewport.append(board);area.append(detail,viewport,element('p',evidencia,'nota-tecnica'));
  area.append(element('h2','Canais e infraestrutura da operação'),
    faixaMarcas([['framer','Vitrine da Nuvem Go.'],['nuvemshop','Catálogo e checkout'],['railway','Hospedagem do painel']]),
    element('h3','Aquisição e governança na jornada'),
    faixaMarcas([['googleads','Pesquisa paga na demo'],['meta','Instagram e Facebook na demo'],['ga4','Medição do site'],['telegram','Aprovações previstas no fluxo']]),
    element('h3','Marketplaces previstos no hub'),
    faixaMarcas([['mercadolivre','Canal previsto'],['shopee','Canal previsto'],['amazon','Canal previsto'],['tiktok','Canal previsto']]));
  area.append(element('small','Leitura dos exports · IO.ADS aparece no contexto da jornada. Os quatro mapas exibidos cobrem atendimento, pedidos, financeiro e governança.'));
  select(0);
}
