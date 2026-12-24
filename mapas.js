// Fluxos ILUSTRATIVOS, criados para a demonstração. Não são cópia dos fluxos de nenhum cliente.
const mapasN8n = (() => {
  const fluxo = (name, nos, ligacoes) => ({ name,
    nodes:nos.map(([nome,kind,x,y]) => ({name:nome,kind,x,y})),
    edges:ligacoes.map(([from,to,out=0]) => ({from,to,out})) });
  return {
    entrada:fluxo('Exemplo · Entrada do WhatsApp',[
      ['Mensagem recebida','webhook',0,180],['Conferir a origem','crypto',230,180],['Organizar a mensagem','code',460,180],
      ['É cliente novo?','if',690,180],['Cadastrar contato','postgres',920,40],['Buscar histórico','postgres',920,320],
      ['Atendente de IA responde','code',1150,180],['Precisa de uma pessoa?','if',1380,180],
      ['Avisar a equipe','httpRequest',1610,40],['Enviar resposta','httpRequest',1610,320]
    ],[[0,1],[1,2],[2,3],[3,4,0],[3,5,1],[4,6],[5,6],[6,7],[7,8,0],[7,9,1]]),
    pedido:fluxo('Exemplo · Do carrinho ao pedido',[
      ['Carrinho confirmado','executeWorkflowTrigger',0,180],['Conferir itens e quantidades','code',230,180],
      ['Consultar estoque','httpRequest',460,180],['Tem estoque?','if',690,180],['Sugerir outro produto','code',920,340],
      ['Reservar os itens','postgres',920,40],['Valor pede aprovação?','if',1150,40],['Pedir o ok do dono','httpRequest',1380,-100],
      ['Criar pedido na loja','httpRequest',1610,40],['Enviar link de pagamento','httpRequest',1840,40],['Registrar a venda','postgres',2070,40]
    ],[[0,1],[1,2],[2,3],[3,5,0],[3,4,1],[5,6],[6,7,0],[6,8,1],[7,8],[8,9],[9,10]]),
    financeiro:fluxo('Exemplo · Entrada no financeiro',[
      ['Aviso de pagamento','webhook',0,120],['Conferir o aviso','crypto',230,120],['Localizar o pedido','httpRequest',460,120],
      ['Pagamento confirmado?','if',690,120],['Calcular taxas e repasse','code',920,0],['Atualizar o financeiro','postgres',1150,0],
      ['Liberar a separação','httpRequest',1380,0],['Manter como pendente','postgres',920,260]
    ],[[0,1],[1,2],[2,3],[3,4,0],[3,7,1],[4,5],[5,6]]),
    conciliar:fluxo('Exemplo · Conferência automática',[
      ['Rodar de tempos em tempos','scheduleTrigger',0,80],['Ler pedidos alterados','httpRequest',230,80],
      ['Comparar com a Central','code',460,80],['Encontrou diferença?','if',690,80],
      ['Corrigir o registro','postgres',920,0],['Encerrar sem mudanças','code',920,190]
    ],[[0,1],[1,2],[2,3],[3,4,0],[3,5,1]])
  };
})();
