import { Test, TestingModule } from '@nestjs/testing';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';

describe('OrdersController', () => {
  let controller: OrdersController;
  let service: OrdersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrdersController],
      providers: [OrdersService],
    }).compile();

    controller = module.get<OrdersController>(OrdersController);
    service = module.get<OrdersService>(OrdersService);
  });

  it('controller deve estar definido', () => {
    expect(controller).toBeDefined();
  });

  it('deve chamar service.packOrders ao criar pedido', () => {
    const mockPedido = { pedidos: [] };
    const spy = jest.spyOn(service, 'packOrders').mockReturnValue({ pedidos: [{ pedido_id: 1, caixas: [] }] });

    controller.create(mockPedido);

    expect(spy).toHaveBeenCalledWith(mockPedido);
  });
});

