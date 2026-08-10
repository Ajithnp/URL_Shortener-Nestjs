import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import configuration from './config/configuration';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { LinksModule } from './links/links.module';
import { CacheModule } from './cache/cache.module';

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
  ],
})
export class AppModule {}
