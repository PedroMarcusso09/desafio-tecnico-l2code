import { OrdersService } from './orders.service';

describe('OrdersService', () => {
  let service: OrdersService;

  beforeEach(() => {
    service = new OrdersService();
  });

it('deve empacotar dois produtos em uma única caixa', () => {
  const pedidos = {
    pedidos: [
      {
        pedido_id: 1,
        produtos: [
          { produto_id: 'PS5', dimensoes: { altura: 40, largura: 10, comprimento: 25 } },
          { produto_id: 'Volante', dimensoes: { altura: 40, largura: 30, comprimento: 30 } },
        ],
      },
    ],
  };

  const resultado = service.packOrders(pedidos);

  expect(resultado.pedidos[0].pedido_id).toBe(1);
  expect(resultado.pedidos[0].caixas[0].produtos).toEqual(
    expect.arrayContaining(['PS5', 'Volante']),
  );
});

it('deve marcar produto como não empacotável quando não cabe em nenhuma caixa', () => {
  const pedidos = {
    pedidos: [
      {
        pedido_id: 2,
        produtos: [
          { produto_id: 'Cadeira Gamer', dimensoes: { altura: 120, largura: 60, comprimento: 70 } },
        ],
      },
    ],
  };

  const resultado = service.packOrders(pedidos);

  expect(resultado.pedidos[0].caixas[0].observacao).toBe(
    'Produto não cabe em nenhuma caixa disponível.',
  );
});

});