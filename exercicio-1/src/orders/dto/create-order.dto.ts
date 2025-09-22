import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsString, ValidateNested, IsArray } from 'class-validator';
import { Type } from 'class-transformer';

export class DimensoesDto {
  @ApiProperty({ example: 40 })
  @IsInt()
  altura: number;

  @ApiProperty({ example: 10 })
  @IsInt()
  largura: number;

  @ApiProperty({ example: 25 })
  @IsInt()
  comprimento: number;
}

export class ProdutoDto {
  @ApiProperty({ example: 'PS5' })
  @IsString()
  produto_id: string;

  @ApiProperty({ type: DimensoesDto })
  @ValidateNested()
  @Type(() => DimensoesDto)
  dimensoes: DimensoesDto;
}

export class PedidoDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  pedido_id: number;

  @ApiProperty({ type: [ProdutoDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProdutoDto)
  produtos: ProdutoDto[];
}

export class CreatePedidosDto {
  @ApiProperty({ type: [PedidoDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PedidoDto)
  pedidos: PedidoDto[];
}


