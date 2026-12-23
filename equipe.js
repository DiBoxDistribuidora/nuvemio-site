// ===== Equipe de IA: DIO., IO. e as personas do Comercial =====
const equipe = [
  {
    id:'eq-dio', canal:'WhatsApp executivo', nome:'DIO.', artigo:'o', cargo:'Diretor de IA',
    foto:'assets/equipe/dio-celular.jpg', alt:'DIO., diretor de IA: homem de óculos e blazer azul-marinho gravando um áudio no celular',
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
    zap:{titulo:'· Diretor de IA', avatar:'assets/equipe/dio-sorriso.jpg', rotulo:'Conversa ilustrativa · dados da ronda de 20/12', quem:'Dono da loja', quemEn:'Store owner', pt:'Diretor, como foi a semana? Me manda o relatório?', en:'DIO., introduce yourself to Meta!'},
    expressoes:[['analisando','Analisando números'],['sorriso','Sorriso padrão'],['pensativo','Pensativo'],['comemorando','Comemorando'],['piscadinha','Piscadinha']],
    pasta:'dio', vozes:{pt:'assets/vozes/dio-pt.mp3?v=2', en:'assets/vozes/dio-en.mp3?v=2'}, videos:{pt:'assets/videos/dio-pt.mp4?v=2', en:'assets/videos/dio-en.mp4?v=2'}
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
    pasta:'io', vozes:{pt:'assets/vozes/io-pt.mp3?v=2', en:'assets/vozes/io-en.mp3?v=2'}
  },
  {
    id:'eq-comercial', canal:'WhatsApp comercial', nome:'Personas do Comercial', cargo:'Atendentes de IA',
    foto:'assets/equipe/dandara-celular.jpg', alt:'Dandara, atendente da Nuvem Go.: jovem negra de cabelo cacheado, com uniforme azul-marinho e crachá, gravando um áudio no celular',
    resumo:'A atendente de IA vende no número da própria empresa. Cada cliente ganha a sua, com nome, voz e regras próprias.',
    pontos:[
      ['Atende e orça','Catálogo, preços e orçamento na hora, com as regras da empresa.'],
      ['Respeita o jeito de vender','Pedido mínimo, formas de pagamento e prazos de cada cliente.'],
      ['Passa para um humano','Pedidos grandes e casos sensíveis vão para o dono.'],
      ['Coexistência','O número continua no WhatsApp do celular da empresa.']
    ],
    personas:[
      ['Dandara','Nuvem Go., atacado digital B2B','Cliente nº 1 · em operação','assets/equipe/dandara-sorrindo.jpg'],
      ['Duda','DiBox Distribuidora, atacado B2B','Cliente nº 2 · piloto','assets/equipe/duda-sorrindo.jpg']
    ],
    zap:{titulo:'· Nuvem Go.', avatar:'assets/equipe/dandara-sorrindo.jpg', rotulo:'Conversa ilustrativa', quem:'Cliente', quemEn:'Customer', pt:'Oi! Quero comprar no atacado, pode me ajudar?', en:'Dandara, say hi to Meta!'},
    expressoes:[['neutra','Neutra'],['sorrindo','Sorrindo'],['explicando','Explicando'],['surpresa','Surpresa positiva'],['piscando','Piscando'],['apontando','Apontando']],
    pasta:'dandara', vozes:{pt:'assets/vozes/dandara-pt.mp3', en:'assets/vozes/dandara-en.mp3'}, videos:{pt:'assets/videos/dandara-pt.mp4?v=2', en:'assets/videos/dandara-en.mp4?v=2'}, nomeVoz:'Dandara', legendaExpressoes:'Ficha oficial da Dandara · seis expressões de referência'
  },
  {
    id:'eq-duda', canal:'WhatsApp comercial', nome:'Duda', cargo:'Atendente de IA · DiBox Distribuidora',
    foto:'assets/equipe/duda-celular.jpg', alt:'Duda, atendente da DiBox Distribuidora: jovem morena de cabelo castanho preso, com polo azul-marinho da DiBox e crachá, segurando o celular',
    resumo:'A Duda é exclusiva da DiBox Distribuidora: rosto, voz e regras criados só para ela. Atende o lojista no WhatsApp, monta o orçamento e chama a equipe quando precisa.',
    pontos:[
      ['Entende texto e áudio','O cliente escreve ou manda áudio, e ela responde do mesmo jeito.'],
      ['Monta o pedido','Consulta a loja, confere preço e mínimo e envia o link de compra.'],
      ['Segue as regras da DiBox','Pagamento, prazo, garantia e quantidade mínima por produto.'],
      ['Chama o setor humanizado','A equipe assume a conversa pelo painel e devolve quando terminar.']
    ],
    zap:{titulo:'· DiBox Distribuidora', avatar:'assets/equipe/duda-sorrindo.jpg', rotulo:'Conversa ilustrativa', quem:'Cliente', quemEn:'Customer', pt:'Oi! Tenho uma loja e quero comprar no atacado.', en:'Hi! I own a shop and want to buy wholesale.'},
    expressoes:[['neutra','Neutra'],['sorrindo','Sorrindo'],['explicando','Explicando'],['surpresa','Surpresa positiva'],['piscando','Piscando'],['apontando','Apontando']],
    pasta:'duda', videos:{pt:'assets/videos/duda-pt.mp4', en:'assets/videos/duda-en.mp4'}, vozes:{pt:'assets/vozes/duda-pt.mp3', en:'assets/vozes/duda-en.mp3'}, legendaExpressoes:'Ficha oficial da Duda · seis expressões de referência'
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
    }

    const cena = montarCena(p, visual, p.pasta);

    const texto = element('div',null,'equipe-texto');
    texto.append(element('span',p.canal,'equipe-canal'));
    const h = element('h2'); h.append(p.nome+' ', element('small',p.cargo)); texto.append(h);
    texto.append(element('p',p.resumo,'equipe-resumo'));
    if (p.vozes) texto.append(botoesVoz(p, cena));
    if (cena.chat) texto.append(cena.chat);
    const lista = element('ul',null,'equipe-pontos');
    for (const [t,d] of p.pontos) { const li = element('li'); li.append(element('strong',t),element('span',d)); lista.append(li); }
    texto.append(lista);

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
function botoesVoz(p, cena){
  const linha = element('div',null,'equipe-vozes');
  linha.append(element('span','Veja e ouça '+(p.nomeVoz||p.nome)+':','equipe-vozes-rot'));
  for (const [lang,rot] of [['pt','🇧🇷 Português'],['en','🇺🇸 English']]){
    const b = element('button',null,'voz-btn'); b.type='button';
    b.append(element('span','▶','voz-icone'), element('span',rot));
    b.setAttribute('aria-label','Ver e ouvir '+(p.nomeVoz||p.nome)+' em '+(lang==='pt'?'português':'inglês'));
    b.addEventListener('click',()=>cena.tocar(lang));
    cena.botoes[lang] = b; linha.append(b);
  }
  return linha;
}
