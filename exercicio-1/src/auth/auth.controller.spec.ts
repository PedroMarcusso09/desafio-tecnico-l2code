import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            login: jest.fn().mockReturnValue({ access_token: 'fake_token' }),
          },
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    service = module.get<AuthService>(AuthService);
  });

  it('controller deve estar definido', () => {
    expect(controller).toBeDefined();
  });

  it('deve retornar um token ao chamar login', () => {
    const result = controller.login({ username: 'pedro' });
    expect(result).toEqual({ access_token: 'fake_token' });
    expect(service.login).toHaveBeenCalledWith('pedro');
  });
});
