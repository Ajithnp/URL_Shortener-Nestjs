import { Module } from '@nestjs/common';
import { LinksService } from './links.service';
import { LinksController } from './links.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Link, LinkSchema } from './entities/link.entity';
import { LINKS_REPOSITORY, LINKS_SERVICE } from './interfaces/links.di.tokens';
import { LinksRepository } from './links.repository';
import { CacheModule } from '../cache/cache.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Link.name, schema: LinkSchema }]),
    CacheModule,
  ],
  controllers: [LinksController],
  providers: [
    { provide: LINKS_SERVICE, useClass: LinksService },
    { provide: LINKS_REPOSITORY, useClass: LinksRepository },
  ],
})
export class LinksModule {}
