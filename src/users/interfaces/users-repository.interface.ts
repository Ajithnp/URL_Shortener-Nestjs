import { IBaseRepository } from '../../common/interfaces/base-repository.interface';
import { UserDocument } from '../entities/user.entity';

export interface IUsersRepository extends IBaseRepository<UserDocument> {
  findByEmail(email: string): Promise<UserDocument | null>;
}
