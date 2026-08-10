import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-jwt';
import { Request } from 'express';
import { ConfigService } from '@nestjs/config';
import {
  JwtPayload,
  ValidatedUser,
} from '../interfaces/auth-response.interface';
import { ERROR_MESSAGES } from 'src/common/constants/error-messages.constant';
import { TOKEN_BLACKLIST_SERVICE } from 'src/common/services/token-blacklist/token-blacklist.di.token';
import type { ITokenBlacklistService } from 'src/common/services/token-blacklist/token-blacklist.interface';
import { REFRESH_TOKEN_COOKIE } from 'src/common/constants/cookie';

@Injectable()
export class RefreshTokenStrategy extends PassportStrategy(
  Strategy,
  'jwt-refresh',
) {
  constructor(
    @Inject(TOKEN_BLACKLIST_SERVICE)
    private readonly tokenBlacklistService: ITokenBlacklistService,
    config: ConfigService,
  ) {
    super({
      jwtFromRequest: (req: Request) => {
        if (req && req.cookies) {
          const cookies = req.cookies as Record<string, string | undefined>;
          return cookies[REFRESH_TOKEN_COOKIE] || null;
        }
        return null;
      },
      ignoreExpiration: false,
      secretOrKey: config.get<string>('jwt.refreshSecret') as string,
      passReqToCallback: true,
    });
  }

  async validate(req: Request, payload: JwtPayload): Promise<ValidatedUser> {
    const cookies = req.cookies as
      Record<string, string | undefined> | undefined;
    const refreshToken = cookies?.[REFRESH_TOKEN_COOKIE];
    if (!refreshToken) {
      throw new UnauthorizedException(ERROR_MESSAGES.AUTH.INVALID_CREDENTIALS);
    }
    const isBlacklisted =
      await this.tokenBlacklistService.isBlacklisted(refreshToken);
    if (isBlacklisted) {
      throw new UnauthorizedException(ERROR_MESSAGES.AUTH.INVALID_CREDENTIALS);
    }

    return { userId: payload.sub, email: payload.email };
  }
}
