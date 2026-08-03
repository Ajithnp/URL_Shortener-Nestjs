import { RegisterDto } from '../dto/register.dto';
import { LoginDto } from '../dto/login.dto';
import {AuthResponse,UserResponseDTO} from './auth-response.interface';

export interface IAuthService {
    register(dto: RegisterDto): Promise<AuthResponse<UserResponseDTO>>;
    login(dto: LoginDto): Promise<AuthResponse<UserResponseDTO>>;
    refreshTokens(userId: string): Promise<AuthResponse<UserResponseDTO>>;

}