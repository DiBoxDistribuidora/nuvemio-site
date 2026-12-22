// Tudo o que se lê na página está aqui.
// MÉTRICAS: preencha só com número medido, por exemplo "+32%". Enquanto for null, o site no ar mostra "Em medição".
const METRICAS = { qualificacao:null, tempo:null, atribuicao:null, horas:null };

// ÁUDIOS por parceiro. O link define a versão: ?partner=meta ou ?partner=google. Sem nada no link, vale a versão Meta.
// Para trocar uma voz, basta substituir o arquivo em /assets/audio com o mesmo nome.
// Para ativar o Google, basta colocar os três arquivos -google.mp3 na pasta: os botões aparecem sozinhos.
const AUDIOS = {
  meta:   { io:'audio/io-meta.mp3',   diretor:'audio/diretor-meta.mp3',   comercial:'audio/comercial-meta.mp3' },
  google: { io:'audio/io-google.mp3', diretor:'audio/diretor-google.mp3', comercial:'audio/comercial-google.mp3', conferir:true }
};
const AUDIO_ROTULOS = { io:'Ouvir apresentação da IO.', diretor:'Ouvir o Diretor IA', comercial:'Ouvir a Comercial IA', pausar:'Pausar', erro:'Áudio indisponível' };
const AUDIO_ETAPAS = { 0:'diretor', 2:'comercial' };   // etapa 1 e etapa 3 da esteira

const TEXTOS = {
pt:{
  menu:['Visão Geral','Arquitetura','Resultados'], painel:'Acessar Painel Principal',
  legais:['Privacidade','Termos','Exclusão de dados'],
  aviso:'Google, Meta e as demais marcas citadas pertencem aos seus titulares.',
  geral:{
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
    retorno:'Conversão real volta para a mídia', rotulos:['Entrada (Trigger)','Tecnologia/IA aplicada','Saída (Handoff)'], nav:['Etapa anterior','Próxima etapa'],
    etapas:[
      ['Diretor de Tráfego','Cérebro','Análise estratégica, definição de verba, públicos e metas com base no ROAS real.','',
        'Resultados das campanhas e pedidos pagos.','IA de análise estratégica sobre o ROAS real.','Verba, públicos e metas para o Gestor de Tráfego.'],
      ['Gestor de Tráfego','Execução','Criação, subida e ajuste diário de campanhas via APIs oficiais (Google Ads / Meta).','',
        'Verba, públicos e metas do Diretor de Tráfego.','IA de execução com as APIs oficiais (Google Ads / Meta).','Campanhas no ar, levando o cliente ao WhatsApp.'],
      ['Comercial IA','Conversão','Atendimento instantâneo no WhatsApp, qualificação de CNPJ/pedido mínimo e fechamento de orçamento.','',
        'Mensagem do cliente no WhatsApp.','Agente de IA que qualifica CNPJ e pedido mínimo.','Orçamento fechado para o Financeiro.'],
      ['Financeiro','Trava Determinística','Validação 100% via webhook bancário/ERP (zero alucinação) para liberação do pedido.','',
        'Orçamento fechado e aviso de pagamento.','Webhook bancário/ERP, com regra determinística.','Pedido liberado para a Expedição e conversão devolvida à mídia.'],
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
    teseT:'Tese de Parceria: Google & Meta',
    teseL:'A parceria acelera a adoção das APIs oficiais por pequenos e médios atacadistas brasileiros, que passam a recebê-las prontas dentro da operação.',
    teses:[['meta','CAPI','Leva a compra confirmada de volta para a Meta.'],['googleads','Google Ads API','Cria, sobe e ajusta as campanhas dentro da esteira.'],['googleads','Conversões Offline (Data Manager API)','Leva o pedido pago no atacado de volta para o Google.']],
    contatoT:'Agende uma conversa técnica de parceria', contatoL:'', demo:'Testar a demo interativa',
    form:{nome:'Nome',empresa:'Empresa',email:'E-mail corporativo',assunto:'Interesse',opcoes:['Google','Meta','Outra parceria'],msg:'Mensagem (opcional)',enviar:'Agendar conversa',copiar:'Copiar mensagem',
      pronto:'Mensagem pronta no seu aplicativo de e-mail. Se ele não abriu, copie a mensagem e envie para contato@nuvemio.com.br.',copiado:'Mensagem copiada. Envie para contato@nuvemio.com.br.',falhou:'Não foi possível copiar. Escreva para contato@nuvemio.com.br.',titulo:'Conversa técnica de parceria',nota:'O envio é feito pelo seu e-mail.'}}
}};
