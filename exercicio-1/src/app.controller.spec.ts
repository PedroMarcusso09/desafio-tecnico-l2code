import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return status object', () => {
      const result = appController.getStatus();
      expect(result).toHaveProperty('status', 'API rodando');
      expect(result).toHaveProperty('version', '1.0.0');
    });
  });
});
