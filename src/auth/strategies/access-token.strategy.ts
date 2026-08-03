import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { JwtPayload } from '../interfaces/auth-response.interface';


@Injectable()
export class AccessTokenStrategy  extends PassportStrategy(Strategy,'jwt') {
  constructor(config: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.get<string>('jwt.accessSecret') || '',
    });
  }

  async validate(payload: JwtPayload) {
    return { userId: payload.sub, email: payload.email }; // Attaches payload to req.user
  }
}