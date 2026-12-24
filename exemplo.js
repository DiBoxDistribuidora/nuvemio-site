// ===== Operação FICTÍCIA da demonstração =====
// Empresa, pedidos, valores, produtos e conversas são inventados e gerados aqui no navegador.
// Nada é lido de banco, painel ou sistema de cliente.
const exemplo = (() => {
  const DIA = 864e5, DIAS = 60;
  const calendario = new Intl.DateTimeFormat('sv-SE',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'America/Sao_Paulo'});
  const diaDe = t => calendario.format(new Date(t));
  function sorteio(texto) {            // mesma data, mesmos números
    let h = 2166136261;
    for (const c of texto) h = Math.imul(h ^ c.charCodeAt(0),16777619);
    return () => { h += 0x6D2B79F5; let t = Math.imul(h ^ h >>> 15,1 | h); t = t + Math.imul(t ^ t >>> 7,61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  const entre = (r,a,b) => Math.round(a + (b - a) * r());
  const canais = [['site_proprio',5,28000,96000,.045],['mercado_livre',4,6900,21900,.17],['shopee',4,4500,14900,.18],['amazon',2,7900,24900,.15],['tiktok',2,3900,11900,.12]];
  const campanhas = {google_ads:['Kits de atacado','Reposição de estoque'],meta_ads:['Lançamentos da semana','Seja revendedor']};
  const eventos = ['Orçamento enviado','Link de pagamento enviado','Dúvida de prazo respondida','Pedido confirmado','Áudio respondido','Conversa passada para a equipe','Catálogo enviado','Lista de produtos conferida'];
  const itens = [
    ['MOD-101','Casa','Depósito A',420,396,10,60],['MOD-102','Casa','Depósito A',188,170,5,40],['MOD-118','Cozinha','Depósito A',36,31,10,40],
    ['MOD-204','Cozinha','Depósito B',560,524,10,80],['MOD-215','Eletrônicos','Depósito B',94,88,2,20],['MOD-221','Eletrônicos','Depósito B',0,0,2,15],
    ['MOD-307','Organização','Depósito A',275,260,5,50],['MOD-312','Papelaria','Depósito B',730,705,20,100]
  ];
  const linhas = []; let numero = 2400, abertas = 9, espera = 1;
  const conversa = new Map();
  const gravar = (modulo,origem,quando,dados,topo) => linhas[topo ? 'unshift' : 'push']({modulo,origem,dados,ocorrido_em:new Date(quando).toISOString()});
  function pedido(canal,quando,r,topo,conciliado) {
    const [origem,,min,max,taxa] = canal, bruto = entre(r,min,max), erp = String(++numero), pct = p => Math.round(bruto * p);
    const base = {pedido_erp:erp,bruto_centavos:bruto};
    gravar('financeiro','bling',quando,{...base,status:'pago',referencia_integracao:'IO-' + erp,confirmado_erp:true},topo);
    if (conciliado) gravar('financeiro','bling',quando,{...base,status:'conciliado',taxas_centavos:pct(taxa),estornos_centavos:0,chargebacks_centavos:0,creditos_centavos:0,
      custo_centavos:pct(.54 + r()*.05),logistica_centavos:pct(.05),despesas_operacionais_centavos:pct(.04),impostos_centavos:pct(.06)},topo);
    if (origem === 'site_proprio' && r() < .42) {
      const fonte = r() < .62 ? 'google_ads' : 'meta_ads', i = r() < .6 ? 0 : 1;
      gravar('atribuicao',fonte,quando,{pedido_erp:erp,erp:'bling',campanha_id:fonte + i,campanha_nome:campanhas[fonte][i]},topo);
    }
    gravar('marketplaces',origem,quando,{pedidos:1,faturamento_centavos:bruto,status:'ok'},topo);
    return {origem,bruto};
  }
  const inicio = Date.now();
  const minutoDoDia = t => { const [h,m] = new Intl.DateTimeFormat('pt-BR',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'America/Sao_Paulo'}).format(new Date(t)).split(':').map(Number); return h*60 + m; };
  const feito = Math.max(.62,minutoDoDia(inicio) / 1440);   // hoje ainda está em andamento
  for (let n = DIAS - 1; n >= 0; n--) {
    const meio = inicio - n*DIA, dia = diaDe(meio), r = sorteio('modelo' + dia), fator = n ? 1 : feito;
    const semana = new Date(dia + 'T12:00:00Z').getUTCDay(), ritmo = (semana === 0 ? .55 : semana === 6 ? .75 : 1) * (1.12 - n*.004) * fator;
    const inicioDia = Date.parse(dia + 'T03:00:00Z'), fim = n ? inicioDia + DIA - 6e4 : inicio;
    const hora = () => inicioDia + (fim - inicioDia) * (.05 + .93*r());
    const google = entre(r,16000,23500)*ritmo, meta = entre(r,9000,15500)*ritmo, cg = Math.round(google/entre(r,118,150)), cm = Math.round(meta/entre(r,82,110));
    const lg = Math.round(cg*.075), lm = Math.round(cm*.05);
    gravar('trafego','google_ads',fim,{gasto_centavos:Math.round(google),cliques:cg,impressoes:cg*entre(r,9,13),leads:lg});
    gravar('trafego','meta_ads',fim,{gasto_centavos:Math.round(meta),cliques:cm,impressoes:cm*entre(r,38,55),leads:lm});
    gravar('trafego','ga4',fim,{sessoes:Math.round((cg + cm)*1.32)});
    gravar('trafego','leads',fim,{leads:lg + lm,leads_qualificados:Math.round((lg + lm)*.62)});
    for (const canal of canais) {
      const total = Math.round(canal[1] * ritmo * (.7 + r()*.7));
      for (let i = 0; i < total; i++) pedido(canal,hora(),r,false,n > 1);
    }
    const c = Math.round(entre(r,17,29)*ritmo);
    conversa.set(dia,{conversas:c,recebidas:Math.round(c*3.4),enviadas:Math.round(c*3.1)});
  }
  for (let i = 0; i < 8; i++) atendimento(inicio - i*6.5*6e4 - 4e4,eventos[(i*3) % eventos.length]);
  linhas.sort((a,b) => b.ocorrido_em.localeCompare(a.ocorrido_em));
  function atendimento(quando,tipo,topo) {
    gravar('atendimento','demo',quando,{tipo_evento:tipo,conversas_ativas:abertas,aguardando:espera,fora_sla:0,sla_minutos:5,tempo_resposta_ia_segundos:9 + abertas % 5},topo);
  }

  const integracoes = [['n8n','monitor_n8n','Fluxos respondendo'],['n8n','alerta_n8n','Nenhuma falha aberta'],['bling','consulta_bling','Pedidos conferidos'],
    ['bling','processamento_financeiro','Fila em dia'],['bling','webhook_bling','Avisos chegando'],['whatsapp','caixa_whatsapp','Mensagens entrando']];
  const blocos = ['google_ads','meta_ads','ga4','leads','chatwoot','agente_ia','carrinho','motor_pedidos','loja','telegram','supabase'];
  function sinais(agora) {
    const s = (origem,atras,dados) => ({modulo:'saude',origem,ocorrido_em:new Date(agora - atras*1000).toISOString(),dados});
    return [...integracoes.map(([o,servico,evidencia],i) => s(o,8 + i*17,{status:'ok',servico,evidencia})),
      ...blocos.map((o,i) => s(o,14 + i*21,{status:'ok',servico:'Sincronização'}))].sort((a,b) => b.ocorrido_em.localeCompare(a.ocorrido_em));
  }
  function ler(de,ate) {
    const agora = Date.now(), hoje = diaDe(agora), soma = {conversas:0,recebidas:0,enviadas:0};
    for (const [dia,c] of conversa) if (dia >= de && dia <= ate) for (const k in soma) soma[k] += c[k];
    const dentro = linhas.filter(l => { const d = diaDe(l.ocorrido_em); return d >= de && d <= ate; });
    const estoque = itens.map(([sku,categoria,deposito,fisico,disponivel,kit,minimo],i) => ({modulo:'estoque',origem:'bling',ocorrido_em:new Date(agora - (i+1)*9e4).toISOString(),
      dados:{sku,categoria,deposito,estoque_fisico:fisico,estoque_disponivel:disponivel,kit_unidades:kit,estoque_minimo:minimo,baixa_sem_duplicidade:true}}));
    const atual = hoje >= de && hoje <= ate, ultimo = dentro.find(l => l.modulo === 'atendimento');
    return {lido_em:new Date(agora).toISOString(),fontes:[...dentro,...(atual ? [...sinais(agora),...estoque] : [])],
      atendimento:soma.conversas ? {...soma,ultimo:ultimo ? ultimo.ocorrido_em : null} : {}};
  }
  // Um acontecimento por vez, como numa operação de verdade.
  let passo = 0;
  function acontecer() {
    const agora = Date.now(), dia = diaDe(agora), c = conversa.get(dia) ?? {conversas:0,recebidas:0,enviadas:0}, k = passo++ % 6;
    conversa.set(dia,c);
    if (k === 2 || k === 5) {
      const canal = canais[k === 2 ? 0 : 1 + Math.floor(Math.random()*4)], feitoAgora = pedido(canal,agora,Math.random,true,false);
      const item = itens[Math.floor(Math.random()*5)]; if (item[4] > 5) { item[4]--; if (passo % 2) item[3]--; }
      if (feitoAgora.origem === 'site_proprio') { c.enviadas++; atendimento(agora,'Pedido confirmado',true); }
    } else if (k === 3) {
      gravar('trafego','google_ads',agora,{gasto_centavos:130,cliques:1,impressoes:11,leads:0},true);
      gravar('trafego','ga4',agora,{sessoes:1},true);
    } else {
      if (k === 0) { c.conversas++; abertas = Math.min(14,abertas + 1); } else abertas = Math.max(6,abertas - (Math.random() < .5 ? 1 : 0));
      espera = Math.floor(Math.random()*3); c.recebidas++; c.enviadas++;
      atendimento(agora,eventos[Math.floor(Math.random()*eventos.length)],true);
    }
  }
  return {ler,acontecer,diaDe,hoje:() => diaDe(Date.now()),primeiro:diaDe(inicio - (DIAS - 1)*DIA)};
})();
