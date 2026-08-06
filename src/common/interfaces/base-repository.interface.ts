import { QueryFilter, UpdateQuery } from 'mongoose';

export interface IBaseRepository<T> {
  create(data: Partial<T>): Promise<T>;
  findById(id: string): Promise<T | null>;
  findOne(filter: QueryFilter<T>): Promise<T | null>;
  findAll(filter?: QueryFilter<T>): Promise<T[]>;
  updateById(id: string, data: UpdateQuery<T>): Promise<T | null>;
  findOneAndUpdate(
    filter: QueryFilter<T>,
    data: UpdateQuery<T>,
  ): Promise<T | null>;
  deleteById(id: string): Promise<T | null>;
}
