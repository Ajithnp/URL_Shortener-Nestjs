import { Module } from '@nestjs/common';
import { RedisService } from './redis-cache.service';

@Module({
  providers: [RedisService],
  exports: [RedisService],
})
export class RedisModule {}
