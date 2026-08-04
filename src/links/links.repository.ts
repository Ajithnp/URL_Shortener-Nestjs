import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepository } from '../common/repositories/base.repository';
import { Link, LinkDocument } from "./entities/link.entity";
import { ILinksRepository } from './interfaces/links-repository.interface';


@Injectable()
export class LinksRepository extends BaseRepository<LinkDocument> implements ILinksRepository {
    constructor(
        @InjectModel(Link.name) private linkModel: Model<LinkDocument>,
    ) {
        super(linkModel);
    }

    async findByShortCode(shortCode: string): Promise<LinkDocument | null> {
        return this.linkModel.findOne({ shortCode }).exec();
    }

    findAllByUser(userId: string): Promise<LinkDocument[]> {
        return this.model.find({ userId }).sort({ createdAt: -1 }).exec();
    }

    async incrementClicks(id: string): Promise<void> {
        await this.model.updateOne({ _id: id }, { $inc: { clicks: 1 } }).exec();
    }

}