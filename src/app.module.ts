import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import configuration from './config/configuration';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { LinksModule } from './links/links.module';
import { CacheModule } from './cache/cache.module';
import { seconds, ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { RATE_LIMITER } from './common/constants/constants';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Makes the ConfigService available across all modules
      load: [configuration],
    }),
    DatabaseModule,
    CacheModule,
    AuthModule,
    LinksModule,
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: seconds(RATE_LIMITER.ttl.ttl1m),
          limit: RATE_LIMITER.limit.limit60,
        },
      ],
    }),
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard, // apply all routes
    },
  ],
})
export class AppModule {}
