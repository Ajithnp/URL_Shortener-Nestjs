import { UserDocument } from '../entities/user.entity';

export interface IUsersService {
  create(email: string, hashedPassword: string): Promise<UserDocument>;
  findByEmail(email: string): Promise<UserDocument | null>;
  findById(id: string): Promise<UserDocument | null>;
  updatePassword(email: string, hashedPassword: string): Promise<UserDocument | null>;
}