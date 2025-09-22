import { AuthService } from './auth.service';
import { JwtService } from '@nestjs/jwt';

describe('AuthService', () => {
  let service: AuthService;
  let jwtService: JwtService;

  beforeEach(() => {
    jwtService = new JwtService({ secret: 'test_secret' });
    service = new AuthService(jwtService);
  });

  it('deve retornar um access_token ao fazer login', async () => {
    const result = await service.login('pedro');

    expect(result).toHaveProperty('access_token');
    expect(typeof result.access_token).toBe('string');
  });
});

