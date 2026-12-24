// Tudo o que se lê na página está aqui.
// MÉTRICAS: preencha só com número medido, por exemplo "+32%". Enquanto for null, o site no ar mostra "Em medição".
const METRICAS = { qualificacao:null, tempo:null, atribuicao:null, horas:null };

// ÁUDIOS por parceiro. /parcerias/ sozinho abre a versão geral; /meta/ (ou ?partner=meta) abre a da Meta; ?partner=google, a do Google.
// Para trocar uma voz, basta substituir o arquivo em /assets/audio com o mesmo nome.
// Google e geral: ao colocar os arquivos -google.mp3 ou io-geral.mp3 na pasta, os botões aparecem sozinhos.
const AUDIOS = {
  geral:  { io:'audio/io-geral.mp3',  diretor:'audio/diretor-geral.mp3',  comercial:'audio/comercial-geral.mp3',  conferir:true },
  meta:   { io:'audio/io-meta.mp3',   diretor:'audio/diretor-meta.mp3',   comercial:'audio/comercial-meta.mp3' },
  google: { io:'audio/io-google.mp3', diretor:'audio/diretor-google.mp3', comercial:'audio/comercial-google.mp3', conferir:true }
};
const AUDIO_ETAPAS = { 0:'diretor', 2:'comercial' };
// PERSONAGENS das etapas. Na versão geral e na da Meta o botão toca o vídeo; na do Google, fica a foto.
const PERSONAGENS = {
  diretor:  { nome:'DIO.',    foto:'equipe/dio-celular.jpg',     video:'videos/dio-en.mp4' },
  comercial:{ nome:'Dandara', foto:'equipe/dandara-celular.jpg', video:'videos/dandara-en.mp4' }
};   // etapa 1 e etapa 3 da esteira

// SELOS DE CURSO da OpenAI Academy, com o nome exato de cada um. A OpenAI informa que eles não são certificações.
// Se houver link público de verificação, coloque no segundo campo que o nome vira link.
const SELOS = [['AI Foundations',''],['Applied AI Foundations',''],['Agents and Workflows',''],['AI Leadership','']];

// IDIOMAS: a página abre em inglês. O botão PT/EN troca, e ?lang=pt no link abre direto em português.
const TEXTOS = {
pt:{
  aba:'Parcerias | Nuvem IO.', pular:'Ir para o conteúdo', paginas:'Páginas', institucional:'Links institucionais', idioma:'Idioma',
  marcaDe:'Nuvem IO. é uma marca de',
  voz:{ io:'Ouvir apresentação da IO.', diretor:'Ouvir o Diretor IA', comercial:'Ouvir a Comercial IA', pausar:'Pausar', erro:'Áudio indisponível' },
  menu:['Visão Geral','Arquitetura','Resultados'], painel:'Acessar Painel Principal',
  legais:['Privacidade','Termos','Exclusão de dados'],
  aviso:'Google, Meta e as demais marcas citadas pertencem aos seus titulares.',
  geral:{
    fundador:{titulo:'Por que criamos a Nuvem IO',
      texto:'A Nuvem IO não nasceu dentro de um laboratório, mas na rotina real do atacado online. Como pequeno empresário que sempre operou o próprio tráfego pago, vivi na pele a dificuldade de escalar campanhas sem tempo para viver dentro do gerenciador ou verba para bancar uma equipe inteira. Criamos esta esteira de Inteligência Operacional para dar ao pequeno e médio distribuidor o poder de um Diretor Geral autônomo — conectando anúncios, WhatsApp e financeiro para escalar com previsibilidade e lucro real.',
      assinatura:'Vinícius Rocha — Fundador, Nuvem IO.',
      credRotulo:'Credenciais & Formação Executiva em IA:', credResumo:'OpenAI Academy • Meta Tech Provider',
      credFrase:'Formação pela OpenAI Academy, aplicada em uma arquitetura orquestrada com Anthropic (Claude) e n8n.',
      credVer:'Ver selos da OpenAI Academy'},
    titulo:'Inteligência Operacional que conecta mídia paga ao caixa real no atacado B2B.',
    lead:'Uma esteira autônoma ponta a ponta que transforma campanhas de Google Ads e Meta Ads em pedidos validados financeiramente — devolvendo sinais reais de conversão para escalar o investimento com precisão.',
    cta:['Explorar Arquitetura','Ver Estudo de Caso'],
    ciclo:['Anúncio','WhatsApp','Pedido','Financeiro','Conversão'], cicloAlt:'Ciclo: anúncio, WhatsApp, pedido, financeiro e a conversão de volta ao anúncio',
    pilares:[
      ['Otimização por Receita Real','Devolução projetada de GCLID e Meta CAPI apenas após aprovação financeira, eliminando leads desqualificados de varejo.'],
      ['Orquestração Multi-Agente','Especialistas de IA atuando em cadeia (Estratégia, Execução de Ads, Comercial WhatsApp e Auditoria).'],
      ['Pronto para Escalar PMEs','Arquitetura modular em piloto em operação própria e desenhada para replicação em distribuidores e atacadistas.']]},
  arq:{
    titulo:'A Esteira de 5 Etapas', lead:'Clique em qualquer etapa e a IO. mostra a entrada, a tecnologia aplicada e a saída.',
    retorno:'Próximo passo: conversão real de volta à mídia', rotulos:['Entrada (Trigger)','Tecnologia/IA aplicada','Saída (Handoff)'], nav:['Etapa anterior','Próxima etapa'],
    etapas:[
      ['Diretor de Tráfego','Cérebro','Análise estratégica, definição de verba, públicos e metas com base no ROAS real.','',
        'Resultados das campanhas e pedidos pagos.','IA de análise estratégica sobre o ROAS real.','Verba, públicos e metas para o Gestor de Tráfego.'],
      ['Gestor de Tráfego','Execução','Próximo passo: criação, subida e ajuste diário de campanhas via APIs oficiais (Google Ads / Meta).','',
        'Verba, públicos e metas do Diretor de Tráfego.','IA de execução com as APIs oficiais (Google Ads / Meta).','Campanhas no ar, levando o cliente ao WhatsApp.'],
      ['Comercial IA','Conversão','Atendimento instantâneo no WhatsApp, qualificação de CNPJ/pedido mínimo e fechamento de orçamento.','',
        'Mensagem do cliente no WhatsApp.','Agente de IA que qualifica CNPJ e pedido mínimo.','Orçamento fechado para o Financeiro.'],
      ['Financeiro','Trava Determinística','Validação 100% via webhook bancário/ERP (zero alucinação) para liberação do pedido.','',
        'Orçamento fechado e aviso de pagamento.','Webhook bancário/ERP, com regra determinística.','Pedido liberado para a Expedição. Próximo passo: conversão devolvida à mídia.'],
      ['Expedição','Humanizada','Geração automática de ficha de separação para despacho físico.','',
        'Pedido liberado pelo Financeiro.','Geração automática da ficha de separação.','Ficha com a equipe, para o despacho físico.']], cta:'Ver Estudo de Caso'},
  res:{
    titulo:'Estudo de Caso', lead:'Laboratório Real - Atacado Online',
    h2:'Operação Manual vs. Esteira Nuvem IO.', cab:['Métrica','Operação Manual','Esteira Nuvem IO.','Resultado'],
    linhas:[
      ['qualificacao','Taxa de Qualificação B2B','Triagem de cada contato feita à mão.','CNPJ e pedido mínimo qualificados pela IA.','[+X%]','Taxa de Qualificação B2B'],
      ['tempo','Tempo de Resposta e Fechamento','Depende de alguém livre para atender.','Atendimento instantâneo no WhatsApp.','[-X%]','Tempo de Resposta e Fechamento'],
      ['atribuicao','Precisão de Atribuição (ROAS Real)','Anúncio avaliado por clique ou mensagem.','Anúncio avaliado pelo pedido pago.','[+X%]','Precisão de Atribuição (ROAS Real)'],
      ['horas','Horas Economizadas na Gestão','Relatórios e ajustes feitos à mão.','Relatórios e ajustes feitos pela esteira.','[X horas/semana]','Horas Economizadas na Gestão']],
    medicao:'Em medição', notaEd:'Clique em um valor para preencher.', notaNo:'',
    teseT:'Tese de Parceria',
    teseL:'A parceria acelera a adoção das APIs oficiais por pequenos e médios atacadistas brasileiros, que passam a recebê-las prontas dentro da operação.',
    teses:[['whatsapp','WhatsApp oficial','Somos Tech Provider da Meta, com o aplicativo aprovado para mensagens e gestão do WhatsApp Business.','geral'],['n8n','Fluxos em n8n','A ligação entre anúncio, WhatsApp, pedidos e financeiro roda em n8n, em produção.','geral'],['supabase','Dados na Supabase','Os dados da operação ficam na Supabase e alimentam os painéis.','geral'],['nuvemshop','Loja conectada','Os pedidos da loja online entram na operação e aparecem no painel do dono.','geral'],['meta','App Nuvem\u00a0IO. aprovado','O aplicativo Nuvem\u00a0IO. foi aprovado no App Review da Meta para mensagens e gestão do WhatsApp Business.'],['meta','CAPI','Próximo passo: levar a compra confirmada de volta para a Meta.'],['googleads','Google Ads API','Cria, sobe e ajusta as campanhas dentro da esteira.'],['googleads','Conversões Offline (Data Manager API)','Leva o pedido pago no atacado de volta para o Google.']],
    contatoT:'Agende uma conversa técnica de parceria', contatoL:'', demo:'Testar a demo interativa',
    form:{nome:'Nome',empresa:'Empresa',email:'E-mail corporativo',assunto:'Interesse',opcoes:['Google','Meta','Outra parceria'],msg:'Mensagem (opcional)',enviar:'Agendar conversa',copiar:'Copiar mensagem',
      pronto:'Mensagem pronta no seu aplicativo de e-mail. Se ele não abriu, copie a mensagem e envie para contato@nuvemio.com.br.',copiado:'Mensagem copiada. Envie para contato@nuvemio.com.br.',falhou:'Não foi possível copiar. Escreva para contato@nuvemio.com.br.',titulo:'Conversa técnica de parceria',nota:'O envio é feito pelo seu e-mail.'}}
},
en:{
  aba:'Partnerships | Nuvem IO.', pular:'Skip to content', paginas:'Pages', institucional:'Company links', idioma:'Language',
  marcaDe:'Nuvem IO. is a brand of',
  voz:{ io:'Listen to IO.’s introduction', diretor:'Listen to the AI Director', comercial:'Listen to the AI Sales Rep', pausar:'Pause', erro:'Audio unavailable' },
  menu:['Overview','Architecture','Results'], painel:'Open Main Dashboard',
  legais:['Privacy','Terms','Data deletion'],
  aviso:'Google, Meta and the other brands mentioned belong to their respective owners.',
  geral:{
    fundador:{titulo:'Why we created Nuvem IO',
      texto:'Nuvem IO wasn’t born inside a laboratory, but in the real routine of online wholesale. As a small business owner who has always run my own paid ads, I felt firsthand how hard it is to scale campaigns without the time to live inside the ads manager or the budget to pay for a whole team. We created this Operational Intelligence pipeline to give small and mid-sized distributors the power of an autonomous General Director — connecting ads, WhatsApp and finance to scale with predictability and real profit.',
      assinatura:'Vinícius Rocha — Founder, Nuvem IO.',
      credRotulo:'AI Credentials & Executive Education:', credResumo:'OpenAI Academy • Meta Tech Provider',
      credFrase:'OpenAI Academy training, applied to an architecture orchestrated with Anthropic (Claude) and n8n.',
      credVer:'View OpenAI Academy badges'},
    titulo:'Operational Intelligence that connects paid media to real cash in B2B wholesale.',
    lead:'An autonomous end-to-end pipeline that turns Google Ads and Meta Ads campaigns into financially validated orders — sending back real conversion signals to scale investment with precision.',
    cta:['Explore the Architecture','View Case Study'],
    ciclo:['Ad','WhatsApp','Order','Finance','Conversion'], cicloAlt:'Cycle: ad, WhatsApp, order, finance and the conversion going back to the ad',
    pilares:[
      ['Optimization by Real Revenue','Projected send-back of GCLID and Meta CAPI only after financial approval, eliminating unqualified retail leads.'],
      ['Multi-Agent Orchestration','AI specialists working in a chain (Strategy, Ads Execution, WhatsApp Sales and Audit).'],
      ['Ready to Scale SMBs','Modular architecture, in pilot in our own operation and designed to be replicated across distributors and wholesalers.']]},
  arq:{
    titulo:'The 5-Stage Pipeline', lead:'Click any stage and IO. shows the input, the technology applied and the output.',
    retorno:'Next step: real conversion back to the media', rotulos:['Input (Trigger)','Technology/AI applied','Output (Handoff)'], nav:['Previous stage','Next stage'],
    etapas:[
      ['Traffic Director','Brain','Strategic analysis, setting budget, audiences and goals based on real ROAS.','',
        'Campaign results and paid orders.','Strategic analysis AI working on real ROAS.','Budget, audiences and goals for the Traffic Manager.'],
      ['Traffic Manager','Execution','Next step: creating, launching and adjusting campaigns daily through official APIs (Google Ads / Meta).','',
        'Budget, audiences and goals from the Traffic Director.','Execution AI using the official APIs (Google Ads / Meta).','Live campaigns, bringing the customer to WhatsApp.'],
      ['AI Sales Rep','Conversion','Instant service on WhatsApp, company tax ID (CNPJ) and minimum order qualification, and quote closing.','',
        'Customer message on WhatsApp.','AI agent that qualifies the CNPJ and the minimum order.','Closed quote sent to Finance.'],
      ['Finance','Deterministic Lock','100% validation via bank/ERP webhook (zero hallucination) to release the order.','',
        'Closed quote and payment notice.','Bank/ERP webhook, with a deterministic rule.','Order released to Shipping. Next step: conversion sent back to the media.'],
      ['Shipping','Human Touch','Automatic picking slip generation for physical dispatch.','',
        'Order released by Finance.','Automatic picking slip generation.','Slip in the team’s hands, for physical dispatch.']], cta:'View Case Study'},
  res:{
    titulo:'Case Study', lead:'Real-World Lab - Online Wholesale',
    h2:'Manual Operation vs. Nuvem IO.', cab:['Metric','Manual Operation','Nuvem IO. Pipeline','Result'],
    linhas:[
      ['qualificacao','B2B Qualification Rate','Every contact screened by hand.','CNPJ and minimum order qualified by AI.','[+X%]','B2B Qualification Rate'],
      ['tempo','Response and Closing Time','Depends on someone being free to reply.','Instant service on WhatsApp.','[-X%]','Response and Closing Time'],
      ['atribuicao','Attribution Accuracy (Real ROAS)','Ads judged by clicks or messages.','Ads judged by the paid order.','[+X%]','Attribution Accuracy (Real ROAS)'],
      ['horas','Management Hours Saved','Reports and adjustments done by hand.','Reports and adjustments done by the pipeline.','[X hours/week]','Management Hours Saved']],
    medicao:'Being measured', notaEd:'Click a value to fill it in.', notaNo:'',
    teseT:'Partnership Thesis',
    teseL:'The partnership speeds up the adoption of official APIs by small and mid-sized Brazilian wholesalers, who receive them ready to use inside their operation.',
    teses:[['whatsapp','Official WhatsApp','We are a Meta Tech Provider, with an app approved for WhatsApp Business messaging and management.','geral'],['n8n','Workflows on n8n','The connection between ads, WhatsApp, orders and finance runs on n8n, in production.','geral'],['supabase','Data on Supabase','Operational data lives on Supabase and feeds the dashboards.','geral'],['nuvemshop','Connected store','Online store orders flow into the operation and show up on the owner’s dashboard.','geral'],['meta','Nuvem\u00a0IO. app approved','The Nuvem\u00a0IO. app passed Meta App Review for WhatsApp Business messaging and management.'],['meta','CAPI','Next step: send the confirmed purchase back to Meta.'],['googleads','Google Ads API','Creates, launches and adjusts campaigns inside the pipeline.'],['googleads','Offline Conversions (Data Manager API)','Sends the paid wholesale order back to Google.']],
    contatoT:'Schedule a technical partnership conversation', contatoL:'', demo:'Try the interactive demo',
    form:{nome:'Name',empresa:'Company',email:'Work email',assunto:'Interest',opcoes:['Google','Meta','Other partnership'],msg:'Message (optional)',enviar:'Schedule a conversation',copiar:'Copy message',
      pronto:'The message is ready in your email app. If it did not open, copy the message and send it to contato@nuvemio.com.br.',copiado:'Message copied. Send it to contato@nuvemio.com.br.',falhou:'Could not copy. Please write to contato@nuvemio.com.br.',titulo:'Technical partnership conversation',nota:'It is sent from your own email.'}}
}};
