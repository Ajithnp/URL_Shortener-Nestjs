import { Controller, Get, Post, Body, Param, Delete, Inject, UseGuards, Request, Redirect, HttpStatus, HttpCode, Query } from '@nestjs/common';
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

  @Get()
  @UseGuards(AccessTokenGuard)
  findAll(
    @Request() req,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const pageNumber = Math.max(1, parseInt(page || '1', 10) || 1);
    const limitNumber = Math.max(1, Math.min(100, parseInt(limit || '10', 10) || 10));

    const links = this.linksService.findAllForUser(req.user.userId, pageNumber, limitNumber);
    return links;

  }

  @Get(':shortCode')
  @Redirect()
  async redirect(@Param('shortCode') shortCode: string) {

    const originalUrl = await this.linksService.resolveAndTrack(shortCode);
    return { url: originalUrl, statusCode: HttpStatus.FOUND };
  }

  @Delete(':id')
  @UseGuards(AccessTokenGuard)
  @HttpCode(HttpStatus.OK)
  async remove(@Param('id') id: string, @Request() req) {
    await this.linksService.remove(id, req.user.userId);
    return { message: SUCCESS_MESSAGES.LINK.DELETED };
  }

}
