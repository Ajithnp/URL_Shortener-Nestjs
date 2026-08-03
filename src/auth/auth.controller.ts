import { Controller, Post, Body, UseGuards, Req, Response, HttpCode, HttpStatus } from '@nestjs/common';
import type { Request as ExpressRequest, Response as ExpressResponse } from 'express';
import { Inject } from '@nestjs/common';
import type { IAuthService } from './interfaces/auth-service.interface';
import { AUTH_SERVICE } from './interfaces/auth-di.tokens';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { AccessTokenGuard } from './guards/access-token.guard';
import { RefreshTokenGuard } from './guards/refresh-token.guard';
import { clearAuthCookie, setAuthCookie } from 'src/common/utils/cookie.util';
import { REFRESH_TOKEN_COOKIE, REFRESH_TOKEN_MAX_AGE, REFRESH_TOKEN_PATH } from 'src/common/constants/cookie';
import { SUCCESS_MESSAGES } from 'src/common/constants/success-messages.constant';


@Controller('auth')
export class AuthController {
    constructor(
        @Inject(AUTH_SERVICE)
        private readonly authService: IAuthService,
    ) { }

    @Post('register')
    async register(@Body() registerDto: RegisterDto, @Response({ passthrough: true }) res: ExpressResponse) {
        const result = await this.authService.register(registerDto);

        setAuthCookie(res, REFRESH_TOKEN_COOKIE, result.refreshToken, REFRESH_TOKEN_MAX_AGE, {
            path: REFRESH_TOKEN_PATH,
        });

        return {
            message: SUCCESS_MESSAGES.AUTH.REGISTERED,
            accessToken: result.accessToken,
            user: result.user,
        };
    }

    @Post('login')
    @HttpCode(HttpStatus.OK)
    async login(@Body() loginDto: LoginDto, @Response({ passthrough: true }) res: ExpressResponse) {
        const result = await this.authService.login(loginDto);

        setAuthCookie(res, REFRESH_TOKEN_COOKIE, result.refreshToken, REFRESH_TOKEN_MAX_AGE, {
            path: REFRESH_TOKEN_PATH,
        });

        return {
            message: SUCCESS_MESSAGES.AUTH.LOGGED_IN,
            accessToken: result.accessToken,
            user: result.user,
        };
    }

    @UseGuards(RefreshTokenGuard)
    @Post('refresh')
    @HttpCode(HttpStatus.OK)
    async refreshTokens(@Req() req: ExpressRequest, @Response({ passthrough: true }) res: ExpressResponse) {
        const { userId } = req.user as { userId: string };

        const result = await this.authService.refreshTokens(userId);

        setAuthCookie(res, REFRESH_TOKEN_COOKIE, result.refreshToken, REFRESH_TOKEN_MAX_AGE, {
            path: REFRESH_TOKEN_PATH,
        });

        return {
            message: SUCCESS_MESSAGES.AUTH.TOKEN_REFRESHED,
            accessToken: result.accessToken,
            user: result.user,
        };
    }

}