export interface ITokenBlacklistService {
  blacklist(token: string, ttlMs: number): Promise<void>;
  isBlacklisted(token: string): Promise<boolean>;
}
