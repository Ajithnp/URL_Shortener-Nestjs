import { Module } from '@nestjs/common';
import { RedisService } from './redis-cache.service';
import { CACHE_SERVICE } from './interfaces/cache.di.token';

@Module({
  providers: [
    {
      provide: CACHE_SERVICE,
      useClass: RedisService,
    },
  ],
  exports: [CACHE_SERVICE],
})
export class CacheModule {}
