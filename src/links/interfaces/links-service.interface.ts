import { CreateLinkDto } from '../dto/create-link.dto';
import { LinkResponseDto } from '../dto/link-response.dto';

export interface ILinksService {
  create(dto: CreateLinkDto, userId: string): Promise<LinkResponseDto>;

}