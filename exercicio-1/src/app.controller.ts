import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('App')
@Controller()
export class AppController {
  @Get()
  getStatus() {
    return {
      status: 'API rodando',
      version: '1.0.0',
      environment: process.env.NODE_ENV || 'development',
    };
  }
}

