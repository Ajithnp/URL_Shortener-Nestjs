import { Module } from '@nestjs/common';
import { RedisService } from '../cache/redis-cache.service';

@Module({
  providers: [RedisService],
  exports: [RedisService],
})
export class RedisModule {}
