import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import Redis, { Redis as RedisType } from 'ioredis';
import { ConfigService } from '@nestjs/config';
import { ICacheService } from './interfaces/cache.interface';
import { SUCCESS_MESSAGES } from 'src/common/constants/success-messages.constant';

@Injectable()
export class RedisService implements ICacheService, OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private readonly redis: RedisType;

  constructor(private readonly configService: ConfigService) {
    this.redis = new Redis({
      host: this.configService.get<string>('redis.host'),
      port: this.configService.get<number>('redis.port'),
    });

    this.redis.on('connect', () => {
      this.logger.log(SUCCESS_MESSAGES.REDIS.CONNECTED);
    });

    this.redis.on('error', (error) => {
      this.logger.error(SUCCESS_MESSAGES.REDIS.ERROR, error);
    });
  }

  async get<T>(key: string): Promise<T | null> {
    const data = await this.redis.get(key);
    return data ? (JSON.parse(data) as T) : null;
  }

  async set<T>(key: string, value: T, ttlSeconds: number = 60) {
    await this.redis.set(key, JSON.stringify(value), 'EX', ttlSeconds);
  }

  async exists(key: string): Promise<number> {
    return this.redis.exists(key);
  }

  async del(key: string) {
    await this.redis.del(key);
  }

  onModuleDestroy() {
    this.redis.disconnect();
  }
}
