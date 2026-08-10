import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-jwt';
import { Request } from 'express';
import { ConfigService } from '@nestjs/config';
import {
  JwtPayload,
  ValidatedUser,
} from '../interfaces/auth-response.interface';
import { ERROR_MESSAGES } from 'src/common/constants/error-messages.constant';

@Injectable()
export class RefreshTokenStrategy extends PassportStrategy(
  Strategy,
  'jwt-refresh',
) {
  constructor(config: ConfigService) {
    super({
      jwtFromRequest: (req: Request) => {
        if (req && req.cookies) {
          const cookies = req.cookies as Record<string, string | undefined>;
          return cookies['refreshToken'] || null;
        }
        return null;
      },
      ignoreExpiration: false,
      secretOrKey: config.get<string>('jwt.refreshSecret') as string,
      passReqToCallback: true,
    });
  }

  validate(req: Request, payload: JwtPayload): ValidatedUser {
    const cookies = req.cookies as
      Record<string, string | undefined> | undefined;
    const refreshToken = cookies?.['refreshToken'];
    if (!refreshToken) {
      throw new UnauthorizedException(ERROR_MESSAGES.AUTH.INVALID_CREDENTIALS);
    }
    return { userId: payload.sub, email: payload.email };
  }
}
