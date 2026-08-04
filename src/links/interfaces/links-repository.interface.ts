import { IBaseRepository } from "../../../src/common/interfaces/base-repository.interface";
import { LinkDocument } from "../entities/link.entity";

export interface ILinksRepository extends IBaseRepository<LinkDocument> {
    findByShortCode(shortCode: string): Promise<LinkDocument | null>;
    findAllByUser(userId: string): Promise<LinkDocument[]>;
    incrementClicks(id: string): Promise<void>;
}
