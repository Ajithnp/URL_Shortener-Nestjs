import { IBaseRepository } from '../../common/interfaces/base-repository.interface';
import { LinkDocument } from '../entities/link.entity';

export interface ILinksRepository extends IBaseRepository<LinkDocument> {
  findByShortCode(shortCode: string): Promise<LinkDocument | null>;
  findAllByUser(
    userId: string,
    page: number,
    limit: number,
  ): Promise<{ links: LinkDocument[]; total: number }>;
  incrementClicks(id: string): Promise<void>;
}
