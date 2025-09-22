import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreatePedidosDto } from './dto/create-order.dto';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth, ApiBody } from '@nestjs/swagger';

@ApiTags('Orders')
@ApiBearerAuth() 
@Controller('orders')
export class OrdersController {
  constructor(private readonly service: OrdersService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  @ApiBody({ type: CreatePedidosDto }) 
  create(@Body() data: CreatePedidosDto) {
    return this.service.packOrders(data);
  }
}