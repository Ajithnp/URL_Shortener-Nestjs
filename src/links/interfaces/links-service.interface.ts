import { CreateLinkDto } from '../dto/create-link.dto';
import {
  LinkResponseDto,
  PaginatedLinksResponseDto,
} from '../dto/link-response.dto';

export interface ILinksService {
  create(dto: CreateLinkDto, userId: string): Promise<LinkResponseDto>;
  findAllForUser(
    userId: string,
    page: number,
    limit: number,
  ): Promise<PaginatedLinksResponseDto>;
  resolveAndTrack(shortCode: string): Promise<string>;
  remove(id: string, userId: string): Promise<void>;
}
