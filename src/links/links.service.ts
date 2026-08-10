import {
  Inject,
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { Types } from 'mongoose';
import { ConfigService } from '@nestjs/config';
import { ILinksService } from './interfaces/links-service.interface';
import type { ILinksRepository } from './interfaces/links-repository.interface';
import { LINKS_REPOSITORY } from './interfaces/links.di.tokens';
import { CreateLinkDto } from './dto/create-link.dto';
import {
  LinkResponseDto,
  PaginatedLinksResponseDto,
} from './dto/link-response.dto';
import * as crypto from 'crypto';
import { ERROR_MESSAGES } from '../common/constants/error-messages.constant';
import { LinkDocument } from './entities/link.entity';
import {
  ATTEMPTS,
  CACHE_KEYS,
  LINKS,
  LINK_CACHE_TTL,
  MAX_COLLISION_ATTEMPTS,
  SHORT_URL_LENGTH,
} from '../common/constants/constants';
import type {
  CachedLink,
  ICacheService,
} from '../cache/interfaces/cache.interface';
import { CACHE_SERVICE } from '../cache/interfaces/cache.di.token';

@Injectable()
export class LinksService implements ILinksService {
  constructor(
    @Inject(LINKS_REPOSITORY)
    private readonly linksRepository: ILinksRepository,
    private readonly config: ConfigService,
    @Inject(CACHE_SERVICE)
    private readonly cacheService: ICacheService,
  ) {}

  async create(dto: CreateLinkDto, userId: string): Promise<LinkResponseDto> {
    const existingLink = await this.linksRepository.findOne({
      userId: new Types.ObjectId(userId),
      originalUrl: dto.originalUrl,
    });
    if (existingLink) {
      return this.mapToResponseDto(existingLink);
    }

    const shortCode = await this.generateUniqueShortCode(dto.originalUrl);

    const newLink = await this.linksRepository.create({
      originalUrl: dto.originalUrl,
      shortCode,
      userId: new Types.ObjectId(userId),
    });

    return this.mapToResponseDto(newLink);
  }

  async findAllForUser(
    userId: string,
    page: number,
    limit: number,
  ): Promise<PaginatedLinksResponseDto> {
    const { links, total } = await this.linksRepository.findAllByUser(
      userId,
      page,
      limit,
    );

    return {
      links: links.map((link) => this.mapToResponseDto(link)),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
    };
  }

  async resolveAndTrack(shortCode: string): Promise<string> {
    const cacheKey = CACHE_KEYS.link(shortCode);

    const cached = await this.cacheService.get<CachedLink>(cacheKey);
    if (cached) {
      await this.linksRepository.incrementClicks(cached.id);

      return cached.originalUrl;
    }

    const link = await this.linksRepository.findByShortCode(shortCode);
    if (!link) {
      throw new NotFoundException(ERROR_MESSAGES.LINK.NOT_FOUND);
    }

    const cachedLink: CachedLink = {
      id: link._id.toString(),
      originalUrl: link.originalUrl,
    };

    await this.cacheService.set(cacheKey, cachedLink, LINK_CACHE_TTL);
    await this.linksRepository.incrementClicks(link._id.toString());

    return link.originalUrl;
  }

  async remove(id: string, userId: string) {
    const link = await this.linksRepository.findOne({
      _id: new Types.ObjectId(id),
      userId: new Types.ObjectId(userId),
    });
    if (!link) {
      throw new NotFoundException(ERROR_MESSAGES.LINK.NOT_FOUND);
    }
    await this.linksRepository.deleteById(id);
  }

  private mapToResponseDto(link: LinkDocument): LinkResponseDto {
    const baseUrl = this.config.get<string>('app.baseUrl');
    return {
      id: link._id.toString(),
      originalUrl: link.originalUrl,
      shortUrl: `${baseUrl}${LINKS}/${link.shortCode}`,
      shortCode: link.shortCode,
      clicks: link.clicks,
      createdAt: link.createdAt,
    };
  }

  private async generateUniqueShortCode(longUrl: string): Promise<string> {
    let attempt = ATTEMPTS;

    // Set a maximum number of attempts to prevent an infinite loop
    while (attempt < MAX_COLLISION_ATTEMPTS) {
      // Salted hash: add the attempt number as a "salt" to ensure a different hash each time
      const salt = attempt > 0 ? String(attempt) : '';
      const hash = crypto
        .createHash('sha256')
        .update(longUrl + salt)
        .digest('base64url')
        .substring(0, SHORT_URL_LENGTH);

      const linkExists = await this.linksRepository.findByShortCode(hash);

      if (!linkExists) {
        return hash;
      }

      // If it exists (a collision occurred), increment the attempt counter, and the loop will continue
      attempt++;
    }

    // If a unique code cannot be found after multiple attempts, throw an error
    throw new InternalServerErrorException(
      ERROR_MESSAGES.LINK.UNIQUE_CODE_GENERATION_ERROR,
    );
  }
}
