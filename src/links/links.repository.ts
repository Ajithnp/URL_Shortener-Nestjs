import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { BaseRepository } from '../common/repositories/base.repository';
import { Link, LinkDocument } from './entities/link.entity';
import { ILinksRepository } from './interfaces/links-repository.interface';

@Injectable()
export class LinksRepository
  extends BaseRepository<LinkDocument>
  implements ILinksRepository
{
  constructor(@InjectModel(Link.name) private linkModel: Model<LinkDocument>) {
    super(linkModel);
  }

  async findByShortCode(shortCode: string): Promise<LinkDocument | null> {
    return this.linkModel.findOne({ shortCode }).exec();
  }

  async findAllByUser(
    userId: string,
    page: number,
    limit: number,
  ): Promise<{ links: LinkDocument[]; total: number }> {
    const skip = (page - 1) * limit;

    const [links, total] = await Promise.all([
      this.model
        .find({ userId: new Types.ObjectId(userId) })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),
      this.model.countDocuments({ userId: new Types.ObjectId(userId) }).exec(),
    ]);

    return { links, total };
  }

  async incrementClicks(id: string): Promise<void> {
    await this.model.updateOne({ _id: id }, { $inc: { clicks: 1 } }).exec();
  }
}
