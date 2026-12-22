const mapasN8n = {
  "financeiro": {
    "name": "Nuvem Go. — Ingestão financeira Bling",
    "nodes": [
      {
        "name": "Eventos de pedidos Bling",
        "kind": "webhook",
        "x": 0,
        "y": 0
      },
      {
        "name": "Preservar bytes assinados",
        "kind": "code",
        "x": 224,
        "y": 0
      },
      {
        "name": "Validar assinatura e enfileirar",
        "kind": "postgres",
        "x": 448,
        "y": 0
      },
      {
        "name": "Responder ao Bling",
        "kind": "respondToWebhook",
        "x": 656,
        "y": 0
      },
      {
        "name": "Consumir fila a cada 30 segundos",
        "kind": "scheduleTrigger",
        "x": 0,
        "y": 336
      },
      {
        "name": "Conferir fila manualmente",
        "kind": "manualTrigger",
        "x": 0,
        "y": 496
      },
      {
        "name": "Reservar um pedido",
        "kind": "postgres",
        "x": 224,
        "y": 336
      },
      {
        "name": "Consultar pedido no Bling",
        "kind": "httpRequest",
        "x": 448,
        "y": 336
      },
      {
        "name": "Conferir canal do Bling",
        "kind": "code",
        "x": 656,
        "y": 336
      },
      {
        "name": "É da Nuvem Go.?",
        "kind": "if",
        "x": 880,
        "y": 336
      },
      {
        "name": "Confirmar pagamento na Nuvemshop",
        "kind": "httpRequest",
        "x": 1104,
        "y": 256
      },
      {
        "name": "Apurar valor e estado",
        "kind": "code",
        "x": 1328,
        "y": 256
      },
      {
        "name": "Atualizar registro financeiro",
        "kind": "postgres",
        "x": 1536,
        "y": 336
      }
    ],
    "edges": [
      {
        "from": 0,
        "to": 1,
        "out": 0
      },
      {
        "from": 1,
        "to": 2,
        "out": 0
      },
      {
        "from": 2,
        "to": 3,
        "out": 0
      },
      {
        "from": 4,
        "to": 6,
        "out": 0
      },
      {
        "from": 6,
        "to": 7,
        "out": 0
      },
      {
        "from": 7,
        "to": 8,
        "out": 0
      },
      {
        "from": 8,
        "to": 9,
        "out": 0
      },
      {
        "from": 9,
        "to": 10,
        "out": 0
      },
      {
        "from": 9,
        "to": 12,
        "out": 1
      },
      {
        "from": 10,
        "to": 11,
        "out": 0
      },
      {
        "from": 11,
        "to": 12,
        "out": 0
      },
      {
        "from": 5,
        "to": 6,
        "out": 0
      }
    ]
  },
  "pedido": {
    "name": "Nuvem Go. — M19 — Pedido WhatsApp e reserva física (rascunho)",
    "nodes": [
      {
        "name": "Carrinho do fluxo autorizado",
        "kind": "executeWorkflowTrigger",
        "x": 0,
        "y": 384
      },
      {
        "name": "Validar carrinho confirmado",
        "kind": "code",
        "x": 240,
        "y": 384
      },
      {
        "name": "Criar pedido real?",
        "kind": "if",
        "x": 480,
        "y": 384
      },
      {
        "name": "Consultar tentativa anterior",
        "kind": "postgres",
        "x": 720,
        "y": 192
      },
      {
        "name": "Carrinho já registrado?",
        "kind": "if",
        "x": 960,
        "y": 192
      },
      {
        "name": "Retornar estado da tentativa",
        "kind": "code",
        "x": 1200,
        "y": 0
      },
      {
        "name": "Conferir fonte Bling e agrupar produtos",
        "kind": "code",
        "x": 1200,
        "y": 384
      },
      {
        "name": "Ler catálogo oficial Nuvemshop",
        "kind": "httpRequest",
        "x": 1440,
        "y": 384
      },
      {
        "name": "Conferir catálogo e montar pedido",
        "kind": "code",
        "x": 1680,
        "y": 384
      },
      {
        "name": "Reservar envio real?",
        "kind": "if",
        "x": 1920,
        "y": 384
      },
      {
        "name": "Retornar simulação",
        "kind": "code",
        "x": 2176,
        "y": 576
      },
      {
        "name": "Reservar carrinho no Supabase",
        "kind": "postgres",
        "x": 2176,
        "y": 240
      },
      {
        "name": "Reserva obtida?",
        "kind": "if",
        "x": 2416,
        "y": 240
      },
      {
        "name": "Retornar disputa pela reserva",
        "kind": "code",
        "x": 2656,
        "y": 576
      },
      {
        "name": "Criar pedido pendente Nuvemshop",
        "kind": "httpRequest",
        "x": 2656,
        "y": 240
      },
      {
        "name": "Classificar retorno da Nuvemshop",
        "kind": "code",
        "x": 2896,
        "y": 240
      },
      {
        "name": "Registrar resultado sem repetir envio",
        "kind": "postgres",
        "x": 3136,
        "y": 240
      },
      {
        "name": "Retornar referência da venda",
        "kind": "code",
        "x": 3376,
        "y": 240
      }
    ],
    "edges": [
      {
        "from": 0,
        "to": 1,
        "out": 0
      },
      {
        "from": 1,
        "to": 2,
        "out": 0
      },
      {
        "from": 2,
        "to": 3,
        "out": 0
      },
      {
        "from": 2,
        "to": 6,
        "out": 1
      },
      {
        "from": 3,
        "to": 4,
        "out": 0
      },
      {
        "from": 4,
        "to": 5,
        "out": 0
      },
      {
        "from": 4,
        "to": 6,
        "out": 1
      },
      {
        "from": 6,
        "to": 7,
        "out": 0
      },
      {
        "from": 7,
        "to": 8,
        "out": 0
      },
      {
        "from": 8,
        "to": 9,
        "out": 0
      },
      {
        "from": 9,
        "to": 11,
        "out": 0
      },
      {
        "from": 9,
        "to": 10,
        "out": 1
      },
      {
        "from": 11,
        "to": 12,
        "out": 0
      },
      {
        "from": 12,
        "to": 14,
        "out": 0
      },
      {
        "from": 12,
        "to": 13,
        "out": 1
      },
      {
        "from": 14,
        "to": 15,
        "out": 0
      },
      {
        "from": 15,
        "to": 16,
        "out": 0
      },
      {
        "from": 16,
        "to": 17,
        "out": 0
      }
    ]
  },
  "conciliar": {
    "name": "Nuvem Go. — M25 — Conciliação financeira Bling",
    "nodes": [
      {
        "name": "Conciliar a cada 5 minutos",
        "kind": "scheduleTrigger",
        "x": -352,
        "y": 0
      },
      {
        "name": "Ler alterações da Nuvem Go. no Bling",
        "kind": "httpRequest",
        "x": -112,
        "y": 0
      },
      {
        "name": "Preparar somente IDs e situações",
        "kind": "code",
        "x": 128,
        "y": 0
      },
      {
        "name": "Recolocar pedidos na fila privada",
        "kind": "postgres",
        "x": 368,
        "y": 0
      }
    ],
    "edges": [
      {
        "from": 0,
        "to": 1,
        "out": 0
      },
      {
        "from": 1,
        "to": 2,
        "out": 0
      },
      {
        "from": 2,
        "to": 3,
        "out": 0
      }
    ]
  },
  "entrada": {
    "name": "Nuvem Go. — Projeto 3 — Chatwoot para Supabase (rascunho)",
    "nodes": [
      {
        "name": "Webhook",
        "kind": "webhook",
        "x": 0,
        "y": 96
      },
      {
        "name": "Filtrar e montar evento",
        "kind": "code",
        "x": 896,
        "y": 0
      },
      {
        "name": "Registrar evento (banco)",
        "kind": "postgres",
        "x": 1120,
        "y": 0
      },
      {
        "name": "Preparar assinatura",
        "kind": "code",
        "x": 224,
        "y": 96
      },
      {
        "name": "Calcular assinatura (segredo)",
        "kind": "crypto",
        "x": 448,
        "y": 96
      },
      {
        "name": "Validar assinatura (fase 2)",
        "kind": "code",
        "x": 672,
        "y": 96
      },
      {
        "name": "T02 — Autorizar mensagem",
        "kind": "if",
        "x": 896,
        "y": 192
      },
      {
        "name": "T02 — Cotar SEDEX",
        "kind": "httpRequest",
        "x": 1120,
        "y": 192
      },
      {
        "name": "T02 — Consultar estoque físico",
        "kind": "httpRequest",
        "x": 1344,
        "y": 192
      },
      {
        "name": "T02 — Conferir cotação e estoque",
        "kind": "code",
        "x": 1568,
        "y": 192
      }
    ],
    "edges": [
      {
        "from": 0,
        "to": 3,
        "out": 0
      },
      {
        "from": 1,
        "to": 2,
        "out": 0
      },
      {
        "from": 3,
        "to": 4,
        "out": 0
      },
      {
        "from": 4,
        "to": 5,
        "out": 0
      },
      {
        "from": 5,
        "to": 1,
        "out": 0
      },
      {
        "from": 5,
        "to": 6,
        "out": 0
      },
      {
        "from": 6,
        "to": 7,
        "out": 0
      },
      {
        "from": 7,
        "to": 8,
        "out": 0
      },
      {
        "from": 8,
        "to": 9,
        "out": 0
      }
    ]
  }
};
