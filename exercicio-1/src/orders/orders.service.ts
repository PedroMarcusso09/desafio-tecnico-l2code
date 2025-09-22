import { Injectable } from '@nestjs/common';

@Injectable()
export class OrdersService {
  private readonly BOXES = [
    { id: 'Caixa 1', height: 30, width: 40, length: 80 },
    { id: 'Caixa 2', height: 50, width: 50, length: 40 },
    { id: 'Caixa 3', height: 50, width: 80, length: 60 },
  ];

  packOrders(data: any) {
    return {
      pedidos: data.pedidos.map(pedido => {
        const caixasUsadas: any[] = [];

        pedido.produtos.forEach(produto => {
          const { altura, largura, comprimento } = produto.dimensoes;
          const volumeProduto = altura * largura * comprimento;

          const caixa = this.BOXES.find(
            b => b.height * b.width * b.length >= volumeProduto,
          );

          if (caixa) {
            let cx = caixasUsadas.find(c => c.caixa_id === caixa.id);
            if (!cx) {
              cx = { caixa_id: caixa.id, produtos: [] };
              caixasUsadas.push(cx);
            }
            cx.produtos.push(produto.produto_id);
          } else {
            caixasUsadas.push({
              caixa_id: null,
              produtos: [produto.produto_id],
              observacao: 'Produto não cabe em nenhuma caixa disponível.',
            });
          }
        });

        return { pedido_id: pedido.pedido_id, caixas: caixasUsadas };
      }),
    };
  }
}

