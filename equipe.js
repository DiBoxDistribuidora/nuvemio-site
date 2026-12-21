// ===== Equipe de IA: DIO., IO. e as personas do Comercial =====
const equipe = [
  {
    id:'eq-dio', canal:'WhatsApp executivo', nome:'DIO.', cargo:'Diretor de IA',
    foto:'assets/equipe/dio-relatorio.jpg', alt:'DIO., diretor de IA: homem de óculos e blazer azul-marinho, sorrindo e mostrando um tablet com gráfico de crescimento',
    resumo:'O DIO. leva a diretoria para o bolso do dono. Ele conversa com o dono e os sócios pelo WhatsApp e responde com os números da própria operação.',
    pontos:[
      ['Pergunta por texto ou áudio','“Como foi a semana?”, “Mudou alguma coisa nas lojas?”. O DIO. responde em linguagem de gente.'],
      ['Consulta os especialistas','Antes de responder, ele cruza o que dizem os diretores de Ads, Comercial e Financeiro.'],
      ['Só age com o “ok”','O DIO. propõe, o dono aprova. Nada é executado sem autorização.'],
      ['Só assuntos da empresa','É um assistente de gestão, não um chatbot genérico.']
    ],
    conversa:[
      ['eu','Diretor, mudou alguma coisa nas lojas?'],
      ['ele','Tudo em ordem! Às 19h16 a ronda confirmou 1.234 ofertas ativas nas 4 vitrines. Nenhuma entrou ou saiu.'],
      ['fonte','Quadro da operação · 20/12 · 19h16']
    ],
    expressoes:[['analisando','Analisando números'],['sorriso','Sorriso padrão'],['pensativo','Pensativo'],['comemorando','Comemorando'],['piscadinha','Piscadinha']],
    pasta:'dio', vozes:{pt:'assets/vozes/dio-pt.mp3', en:'assets/vozes/dio-en.mp3'}
  },
  {
    id:'eq-io', canal:'App Nuvem IO.', nome:'IO.', cargo:'Assistente visual',
    foto:null,
    resumo:'A IO. é a nuvem que mora no painel, e é ela quem está guiando este tour. Ela mostra relatórios, explica cada tela e avisa quando algo pede atenção.',
    pontos:[
      ['Guia o painel','Vai até o que está explicando, fala com você e ensina passo a passo, como neste tour.'],
      ['Expressões com significado','O visor muda conforme o estado: feliz, processando, alerta, comemorando.'],
      ['Estrela de alerta','A estrela laranja flutua ao lado dela e só pulsa quando há um alerta de verdade.'],
      ['Relatórios e alertas','Resume a operação e aponta o que mudou desde a última visita.']
    ],
    expressoes:[['neutra','Neutra'],['feliz','Feliz'],['processando','Processando'],['alerta','Alerta'],['comemorando','Comemorando'],['piscadinha','Piscadinha']],
    pasta:'io', vozes:{pt:'assets/vozes/io-pt.mp3', en:'assets/vozes/io-en.mp3'}
  },
  {
    id:'eq-comercial', canal:'WhatsApp comercial', nome:'Personas do Comercial', cargo:'Atendentes de IA',
    foto:'assets/equipe/dandara-busto.jpg', alt:'Dandara, atendente da Nuvem Go.: jovem negra de cabelo cacheado, com uniforme azul-marinho e crachá',
    resumo:'A atendente de IA vende no número da própria empresa. Cada cliente ganha a sua, com nome, voz e regras próprias.',
    pontos:[
      ['Atende e orça','Catálogo, preços e orçamento na hora, com as regras da empresa.'],
      ['Respeita o jeito de vender','Pedido mínimo, formas de pagamento e prazos de cada cliente.'],
      ['Passa para um humano','Pedidos grandes e casos sensíveis vão para o dono.'],
      ['Coexistência','O número continua no WhatsApp do celular da empresa.']
    ],
    personas:[
      ['Dandara','Nuvem Go., atacado digital B2B','Cliente nº 1 · em operação','assets/equipe/dandara-sorrindo.jpg'],
      ['Duda','DiBox Distribuidora, atacado B2B','Cliente nº 2 · piloto','']
    ],
    expressoes:[['neutra','Neutra'],['sorrindo','Sorrindo'],['explicando','Explicando'],['surpresa','Surpresa positiva'],['piscando','Piscando'],['apontando','Apontando']],
    pasta:'dandara', vozes:{pt:'assets/vozes/dandara-pt.mp3', en:'assets/vozes/dandara-en.mp3'}, nomeVoz:'Dandara', legendaExpressoes:'Ficha oficial da Dandara · seis expressões de referência'
  }
];

function mostrarEquipe(alvo) {
  const intro = element('div',null,'equipe-intro');
  intro.append(element('p','Na Nuvem IO., cada canal tem um personagem com ficha oficial: vistas, expressões, poses e regras de uso. É o mesmo personagem em todo lugar, para o dono, para a equipe e para o cliente.'));
  alvo.append(intro);

  for (const p of equipe) {
    const card = element('section',null,'equipe-card');
    card.id = p.id;

    const visual = element('div',null,'equipe-visual');
    if (p.foto) {
      const img = element('img'); img.src = p.foto; img.alt = p.alt; img.loading = 'lazy';
      visual.append(img);
    } else {
      visual.classList.add('equipe-io');
      const io = element('div',null,'equipe-io-boneco');
      const corpo = element('img'); corpo.src='assets/io-corpo-branca.png'; corpo.alt='IO., nuvem branca pixelada com visor azul-marinho';
      const est = element('img',null,'equipe-io-estrela'); est.src='assets/io-estrela.png'; est.alt='';
      io.append(corpo,est); visual.append(io);
    }

    const texto = element('div',null,'equipe-texto');
    texto.append(element('span',p.canal,'equipe-canal'));
    const h = element('h2'); h.append(p.nome+' ', element('small',p.cargo)); texto.append(h);
    texto.append(element('p',p.resumo,'equipe-resumo'));
    if (p.vozes) texto.append(botoesVoz(p));
    const lista = element('ul',null,'equipe-pontos');
    for (const [t,d] of p.pontos) { const li = element('li'); li.append(element('strong',t),element('span',d)); lista.append(li); }
    texto.append(lista);

    if (p.conversa) {
      const chat = element('div',null,'equipe-chat');
      chat.append(element('span','Conversa ilustrativa com dados reais','equipe-chat-rot'));
      for (const [quem,msg] of p.conversa) chat.append(element('div',msg,'msg '+quem));
      texto.append(chat);
    }
    if (p.personas) {
      const pes = element('div',null,'equipe-personas');
      for (const [nome,emp,sit,img] of p.personas) {
        const c = element('div',null,'persona');
        const av = element('div',null,'persona-avatar');
        if (img) { const i = element('img'); i.src = img; i.alt = ''; av.append(i); } else av.textContent = nome[0];
        const t = element('div'); t.append(element('strong',nome),element('span',emp),element('small',sit));
        c.append(av,t); pes.append(c);
      }
      const nova = element('div',null,'persona nova');
      nova.append(element('div','+','persona-avatar'));
      const t = element('div'); t.append(element('strong','A sua'),element('span','Nome, voz e regras da sua empresa'),element('small','Sob medida'));
      nova.append(t); pes.append(nova);
      texto.append(pes);
    }

    const topo = element('div',null,'equipe-topo');
    topo.append(visual,texto);
    card.append(topo);

    const exp = element('div',null,'equipe-expressoes');
    exp.append(element('span',p.legendaExpressoes || 'Ficha oficial · expressões','equipe-canal'));
    const fila = element('div',null,'expressoes-fila');
    for (const [arq,nome] of p.expressoes) {
      const f = element('figure');
      const i = element('img'); i.src = 'assets/equipe/'+p.pasta+'-'+arq+'.jpg'; i.alt = p.nome+' · '+nome; i.loading='lazy';
      f.append(i, element('figcaption',nome)); fila.append(f);
    }
    exp.append(fila); card.append(exp);
    alvo.append(card);
  }
}

// ===== Vozes: ouvir cada personagem em português e inglês =====
let vozAtual = null, vozBotao = null;
function pararVoz(){ if (vozAtual){ vozAtual.pause(); vozAtual = null; } if (vozBotao){ vozBotao.classList.remove('tocando'); vozBotao = null; } }
function botoesVoz(p){
  const linha = element('div',null,'equipe-vozes');
  linha.append(element('span','Ouça '+(p.nomeVoz||p.nome)+':','equipe-vozes-rot'));
  for (const [lang,rot] of [['pt','🇧🇷 Português'],['en','🇺🇸 English']]){
    const b = element('button',null,'voz-btn'); b.type='button';
    b.append(element('span','▶','voz-icone'), element('span',rot));
    b.setAttribute('aria-label','Ouvir '+(p.nomeVoz||p.nome)+' em '+(lang==='pt'?'português':'inglês'));
    b.addEventListener('click',()=>{
      const mesmo = vozBotao === b; pararVoz(); if (mesmo) return;
      const a = new Audio(p.vozes[lang]); vozAtual = a; vozBotao = b; b.classList.add('tocando');
      a.addEventListener('ended',pararVoz); a.addEventListener('error',()=>{ pararVoz(); b.disabled = true; b.title='Áudio em breve'; });
      a.play().catch(pararVoz);
    });
    linha.append(b);
  }
  return linha;
}
