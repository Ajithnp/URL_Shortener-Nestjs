export interface AuthResponse<T> extends TokenResponseDTO {
  user: T;
}

export interface UserResponseDTO {
  id: string;
  email: string;
  name: string;
}

export interface TokenResponseDTO {
  accessToken: string;
  refreshToken: string;
}

export interface JwtPayload {
  sub: string;
  email: string;
}

export interface ValidatedUser {
  userId: string;
  email: string;
}
