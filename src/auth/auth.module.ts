import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { UsersModule } from '../users/users.module';
import { HashingModule } from '../common/services/hashing.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { AUTH_SERVICE } from './interfaces/auth-di.tokens';
import { JwtModule } from '@nestjs/jwt';
import { AccessTokenStrategy } from './strategies/access-token.strategy';
import { RefreshTokenStrategy } from './strategies/refresh-token.strategy';


@Module({
  imports: [
    PassportModule,
    UsersModule,
    HashingModule,
    JwtModule.register({})
  ],
  controllers: [AuthController],
  providers: [
    { provide: AUTH_SERVICE, useClass: AuthService },
    AccessTokenStrategy,
    RefreshTokenStrategy,
  ],
  exports: [AUTH_SERVICE]
})
export class AuthModule {}