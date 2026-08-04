import { Controller, Get, Post, Body, Param, Delete, Inject, UseGuards, Request, Redirect, HttpStatus, HttpCode } from '@nestjs/common';
import { CreateLinkDto } from './dto/create-link.dto';
import type { ILinksService } from './interfaces/links-service.interface';
import { LINKS_SERVICE } from './interfaces/links.di.tokens';
import { AccessTokenGuard } from '../auth/guards/access-token.guard';
import { SUCCESS_MESSAGES } from 'src/common/constants/success-messages.constant';

@Controller('links')
export class LinksController {
  constructor(
    @Inject(LINKS_SERVICE)
    private readonly linksService: ILinksService,
  ) { }

  @Post()
  @UseGuards(AccessTokenGuard)
  async create(@Body() createLinkDto: CreateLinkDto, @Request() req) {
    const link = await this.linksService.create(createLinkDto, req.user.userId);
    return link;
  }


}
