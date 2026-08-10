import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Inject,
  UseGuards,
  Request,
  Res,
  HttpStatus,
  HttpCode,
  Query,
} from '@nestjs/common';
import type { Response as ExpressResponse } from 'express';
import { CreateLinkDto } from './dto/create-link.dto';
import type { ILinksService } from './interfaces/links-service.interface';
import { LINKS_SERVICE } from './interfaces/links.di.tokens';
import { AccessTokenGuard as AuthGuard } from '../auth/guards/access-token.guard';
import { SUCCESS_MESSAGES } from 'src/common/constants/success-messages.constant';
import { SkipThrottle } from '@nestjs/throttler';

interface RequestWithUser {
  user: {
    userId: string;
    email: string;
  };
}

@SkipThrottle()
@Controller('links')
export class LinksController {
  constructor(
    @Inject(LINKS_SERVICE)
    private readonly linksService: ILinksService,
  ) {}

  @Post()
  @SkipThrottle({ default: false })
  @UseGuards(AuthGuard)
  async create(
    @Body() createLinkDto: CreateLinkDto,
    @Request() req: RequestWithUser,
  ) {
    const link = await this.linksService.create(createLinkDto, req.user.userId);
    return link;
  }

  @Get()
  @UseGuards(AuthGuard)
  findAll(
    @Request() req: RequestWithUser,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const pageNumber = Math.max(1, parseInt(page || '1', 10) || 1);
    const limitNumber = Math.max(
      1,
      Math.min(100, parseInt(limit || '10', 10) || 10),
    );

    const links = this.linksService.findAllForUser(
      req.user.userId,
      pageNumber,
      limitNumber,
    );
    return links;
  }

  @Get(':shortCode')
  async redirect(
    @Param('shortCode') shortCode: string,
    @Res() res: ExpressResponse,
  ) {
    let originalUrl = await this.linksService.resolveAndTrack(shortCode);
    if (!/^https?:\/\//i.test(originalUrl)) {
      originalUrl = `https://${originalUrl}`;
    }
    return res.redirect(HttpStatus.FOUND, originalUrl);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.OK)
  async remove(@Param('id') id: string, @Request() req: RequestWithUser) {
    await this.linksService.remove(id, req.user.userId);
    return { message: SUCCESS_MESSAGES.LINK.DELETED };
  }
}
