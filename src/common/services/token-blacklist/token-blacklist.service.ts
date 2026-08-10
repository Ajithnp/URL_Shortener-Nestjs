import { Inject, Injectable } from '@nestjs/common';
import { CACHE_SERVICE } from 'src/cache/interfaces/cache.di.token';
import type { ICacheService } from 'src/cache/interfaces/cache.interface';
import type { ITokenBlacklistService } from './token-blacklist.interface';
import { CACHE_KEYS } from 'src/common/constants/constants';

@Injectable()
export class TokenBlacklistService implements ITokenBlacklistService {
  constructor(
    @Inject(CACHE_SERVICE)
    private readonly cacheService: ICacheService,
  ) {}

  async blacklist(token: string, ttlMs: number): Promise<void> {
    if (ttlMs <= 0) return;

    await this.cacheService.set(CACHE_KEYS.blackList(token), '1', ttlMs);
  }

  async isBlacklisted(token: string): Promise<boolean> {
    const result = await this.cacheService.exists(CACHE_KEYS.blackList(token));

    return result === 1;
  }
}
