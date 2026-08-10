import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import {
  JwtPayload,
  ValidatedUser,
} from '../interfaces/auth-response.interface';
import { TOKEN_BLACKLIST_SERVICE } from 'src/common/services/token-blacklist/token-blacklist.di.token';
import type { ITokenBlacklistService } from 'src/common/services/token-blacklist/token-blacklist.interface';
import { ERROR_MESSAGES } from 'src/common/constants/error-messages.constant';

@Injectable()
export class AccessTokenStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(
    @Inject(TOKEN_BLACKLIST_SERVICE)
    private readonly tokenBlacklistService: ITokenBlacklistService,
    config: ConfigService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.get<string>('jwt.accessSecret') || '',
      passReqToCallback: true,
    });
  }

  async validate(req: Request, payload: JwtPayload): Promise<ValidatedUser> {
    const token = ExtractJwt.fromAuthHeaderAsBearerToken()(req);
    if (token) {
      const isBlacklisted =
        await this.tokenBlacklistService.isBlacklisted(token);
      if (isBlacklisted) {
        throw new UnauthorizedException(
          ERROR_MESSAGES.AUTH.INVALID_CREDENTIALS,
        );
      }
    }
    return { userId: payload.sub, email: payload.email }; //attach data to req.user
  }
}
