import { RegisterDto } from '../dto/register.dto';
import { LoginDto } from '../dto/login.dto';
import { ForgotPasswordDto } from '../dto/forgot-password.dto';
import { ResetPasswordDto } from '../dto/reset-password.dto';
import { AuthResponse, UserResponseDTO } from './auth-response.interface';

export interface IAuthService {
  register(dto: RegisterDto): Promise<AuthResponse<UserResponseDTO>>;
  login(dto: LoginDto): Promise<AuthResponse<UserResponseDTO>>;
  refreshTokens(userId: string): Promise<AuthResponse<UserResponseDTO>>;
  forgotPassword(dto: ForgotPasswordDto): Promise<{ email: string }>;
  resetPassword(dto: ResetPasswordDto): Promise<void>;
  logout(accessToken: string, refreshToken?: string): Promise<void>;
}
