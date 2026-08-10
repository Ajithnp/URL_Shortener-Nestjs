import {
  Controller,
  Post,
  Body,
  UseGuards,
  Req,
  Response,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import type {
  Request as ExpressRequest,
  Response as ExpressResponse,
} from 'express';
import { Inject } from '@nestjs/common';
import type { IAuthService } from './interfaces/auth-service.interface';
import { AUTH_SERVICE } from './interfaces/auth-di.tokens';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { RefreshTokenGuard } from './guards/refresh-token.guard';
import { clearAuthCookie, setAuthCookie } from 'src/common/utils/cookie.util';
import {
  REFRESH_TOKEN_COOKIE,
  REFRESH_TOKEN_MAX_AGE,
  REFRESH_TOKEN_PATH,
} from 'src/common/constants/cookie';
import { SUCCESS_MESSAGES } from 'src/common/constants/success-messages.constant';
import { AccessTokenGuard as AuthGuard } from './guards/access-token.guard';
import { Throttle } from '@nestjs/throttler';
import { RATE_LIMITER } from 'src/common/constants/constants';

@Controller('auth')
export class AuthController {
  constructor(
    @Inject(AUTH_SERVICE)
    private readonly authService: IAuthService,
  ) {}

  @Throttle({
    default: { limit: RATE_LIMITER.limit.limit4, ttl: RATE_LIMITER.ttl.ttl30s },
  })
  @Post('register')
  async register(
    @Body() registerDto: RegisterDto,
    @Response({ passthrough: true }) res: ExpressResponse,
  ) {
    const result = await this.authService.register(registerDto);

    setAuthCookie(
      res,
      REFRESH_TOKEN_COOKIE,
      result.refreshToken,
      REFRESH_TOKEN_MAX_AGE,
      {
        path: REFRESH_TOKEN_PATH,
      },
    );

    return {
      message: SUCCESS_MESSAGES.AUTH.REGISTERED,
      accessToken: result.accessToken,
      user: result.user,
    };
  }

  @Throttle({
    default: { limit: RATE_LIMITER.limit.limit4, ttl: RATE_LIMITER.ttl.ttl30s },
  })
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body() loginDto: LoginDto,
    @Response({ passthrough: true }) res: ExpressResponse,
  ) {
    const result = await this.authService.login(loginDto);

    setAuthCookie(
      res,
      REFRESH_TOKEN_COOKIE,
      result.refreshToken,
      REFRESH_TOKEN_MAX_AGE,
      {
        path: REFRESH_TOKEN_PATH,
      },
    );

    return {
      message: SUCCESS_MESSAGES.AUTH.LOGGED_IN,
      accessToken: result.accessToken,
      user: result.user,
    };
  }

  @UseGuards(RefreshTokenGuard)
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  async refreshTokens(
    @Req() req: ExpressRequest,
    @Response({ passthrough: true }) res: ExpressResponse,
  ) {
    const { userId } = req.user as { userId: string };
    const result = await this.authService.refreshTokens(userId);

    setAuthCookie(
      res,
      REFRESH_TOKEN_COOKIE,
      result.refreshToken,
      REFRESH_TOKEN_MAX_AGE,
      {
        path: REFRESH_TOKEN_PATH,
      },
    );

    return {
      message: SUCCESS_MESSAGES.AUTH.TOKEN_REFRESHED,
      accessToken: result.accessToken,
      user: result.user,
    };
  }

  @Throttle({
    default: { limit: RATE_LIMITER.limit.limit4, ttl: RATE_LIMITER.ttl.ttl30s },
  })
  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  async forgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto) {
    const result = await this.authService.forgotPassword(forgotPasswordDto);

    return {
      message: SUCCESS_MESSAGES.AUTH.FORGOT_PASSWORD_EMAIL,
      email: result.email,
    };
  }

  @Throttle({
    default: { limit: RATE_LIMITER.limit.limit4, ttl: RATE_LIMITER.ttl.ttl30s },
  })
  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  async resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    await this.authService.resetPassword(resetPasswordDto);

    return {
      message: SUCCESS_MESSAGES.AUTH.PASSWORD_RESET,
    };
  }

  @UseGuards(AuthGuard)
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  async logout(
    @Req() req: ExpressRequest,
    @Response({ passthrough: true }) res: ExpressResponse,
  ) {
    const accessToken = req.headers.authorization?.replace('Bearer ', '') ?? '';
    const cookies = req.cookies as
      Record<string, string | undefined> | undefined;

    const refreshToken = cookies?.[REFRESH_TOKEN_COOKIE];

    await this.authService.logout(accessToken, refreshToken);

    clearAuthCookie(res, REFRESH_TOKEN_COOKIE, {
      path: REFRESH_TOKEN_PATH,
    });

    return {
      message: SUCCESS_MESSAGES.AUTH.LOGGED_OUT,
    };
  }
}
