import { Module, Logger } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';

const logger = new Logger('Database');

@Module({
  imports: [
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('mongoUri'),
        connectionFactory: (connection: {
          on: (event: string, cb: (err?: { message?: string }) => void) => void;
        }) => {
          connection.on('connected', () =>
            logger.log('Database connected successfully'),
          );
          connection.on('error', (error?: { message?: string }) =>
            logger.error(
              `Database connection error: ${error?.message || 'Unknown error'}`,
            ),
          );
          return connection;
        },
      }),
      inject: [ConfigService],
    }),
  ],
  exports: [MongooseModule],
})
export class DatabaseModule {}
