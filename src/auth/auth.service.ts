import {
  Inject,
  Injectable,
  ConflictException,
  UnauthorizedException,
  NotFoundException,
} from '@nestjs/common';
import { JwtService, JwtSignOptions } from '@nestjs/jwt';
import { IAuthService } from './interfaces/auth-service.interface';
import type {
  AuthResponse,
  UserResponseDTO,
} from './interfaces/auth-response.interface';
import type { IUsersService } from '../users/interfaces/users-service.interface';
import { RegisterDto } from './dto/register.dto';
import { USERS_SERVICE } from './../users/interfaces/di.tokens';
import { ERROR_MESSAGES } from '../common/constants/error-messages.constant';
import { HASHING_SERVICE } from '../common/services/hashing/hashing.di.token';
import type { IHashingService } from '../common/services/hashing/hashing.interface';
import { LoginDto } from './dto/login.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { ConfigService } from '@nestjs/config';
import { TOKEN_BLACKLIST_SERVICE } from './../common/services/token-blacklist/token-blacklist.di.token';
import type { ITokenBlacklistService } from './../common/services/token-blacklist/token-blacklist.interface';

@Injectable()
export class AuthService implements IAuthService {
  constructor(
    @Inject(USERS_SERVICE)
    private readonly usersService: IUsersService,
    @Inject(HASHING_SERVICE)
    private readonly hashingService: IHashingService,
    @Inject(TOKEN_BLACKLIST_SERVICE)
    private readonly tokenBlacklistService: ITokenBlacklistService,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
  ) {}

  async register(dto: RegisterDto): Promise<AuthResponse<UserResponseDTO>> {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) {
      throw new ConflictException(ERROR_MESSAGES.AUTH.EMAIL_ALREADY_EXISTS);
    }

    const hashedPassword = await this.hashingService.hash(dto.password);
    const user = await this.usersService.create(
      dto.name,
      dto.email,
      hashedPassword,
    );

    return this.buildAuthResponse(user._id.toString(), user.email, user.name);
  }

  async login(dto: LoginDto): Promise<AuthResponse<UserResponseDTO>> {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user) {
      throw new NotFoundException(ERROR_MESSAGES.USER.NOT_FOUND);
    }

    const passwordMatches = await this.hashingService.compare(
      dto.password,
      user.password,
    );
    if (!passwordMatches) {
      throw new UnauthorizedException(ERROR_MESSAGES.AUTH.INVALID_CREDENTIALS);
    }

    return this.buildAuthResponse(user._id.toString(), user.email, user.name);
  }

  async refreshTokens(userId: string): Promise<AuthResponse<UserResponseDTO>> {
    const user = await this.usersService.findById(userId);
    if (!user) {
      throw new UnauthorizedException(ERROR_MESSAGES.AUTH.INVALID_CREDENTIALS);
    }

    return this.buildAuthResponse(user._id.toString(), user.email, user.name);
  }

  async forgotPassword(dto: ForgotPasswordDto): Promise<{ email: string }> {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user) {
      throw new NotFoundException(ERROR_MESSAGES.USER.NOT_FOUND);
    }

    return { email: user.email };
  }

  async resetPassword(dto: ResetPasswordDto): Promise<void> {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user) {
      throw new NotFoundException(ERROR_MESSAGES.USER.NOT_FOUND);
    }

    const hashedPassword = await this.hashingService.hash(dto.newPassword);
    await this.usersService.updatePassword(dto.email, hashedPassword);
  }

  async logout(accessToken: string, refreshToken: string) {
    await Promise.all([
      this.blacklistToken(refreshToken),
      this.blacklistToken(accessToken),
    ]);
  }

  private async buildAuthResponse(
    userId: string,
    email: string,
    name: string,
  ): Promise<AuthResponse<UserResponseDTO>> {
    const tokens = await this.issueTokens(userId, email);
    return {
      ...tokens,
      user: { id: userId, email, name },
    };
  }

  private async issueTokens(
    userId: string,
    email: string,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    const payload = { sub: userId, email };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: this.config.get<string>('jwt.accessSecret') as string,
        expiresIn: this.config.get<string>(
          'jwt.accessExpiresIn',
        ) as JwtSignOptions['expiresIn'],
      }),
      this.jwtService.signAsync(payload, {
        secret: this.config.get<string>('jwt.refreshSecret') as string,
        expiresIn: this.config.get<string>(
          'jwt.refreshExpiresIn',
        ) as JwtSignOptions['expiresIn'],
      }),
    ]);
    return { accessToken, refreshToken };
  }

  private async blacklistToken(token?: string): Promise<void> {
    if (!token) return;

    const decoded = this.jwtService.decode<{ exp?: number }>(token);

    if (!decoded?.exp) return;

    const ttlMs = decoded.exp * 1000 - Date.now();

    await this.tokenBlacklistService.blacklist(token, ttlMs);
  }
}
