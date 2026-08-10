import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type LinkDocument = Link & Document;

@Schema({ timestamps: true })
export class Link {
  @Prop({ required: true })
  originalUrl: string;

  @Prop({ required: true, unique: true, index: true })
  shortCode: string;

  @Prop({ required: true, type: Types.ObjectId, ref: 'User' })
  userId: Types.ObjectId;

  @Prop({ default: 0 })
  clicks: number;

  createdAt: Date;
  updatedAt: Date;
}

export const LinkSchema = SchemaFactory.createForClass(Link);

LinkSchema.index({ userId: 1, originalUrl: 1 }, { unique: true });
