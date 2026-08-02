import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');
  const configService = app.get<ConfigService>(ConfigService);

  const port = configService.get<number>('port');
  await app.listen(port || 3000);
  logger.log(`Application is running on: http://localhost:${port}`);
}
bootstrap();
