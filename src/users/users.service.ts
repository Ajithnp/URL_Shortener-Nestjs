import { Injectable, Inject } from '@nestjs/common';
import { IUsersService } from './interfaces/users-service.interface';
import { UserDocument } from './entities/user.entity';
import { USERS_REPOSITORY } from './interfaces/di.tokens';
import type { IUsersRepository } from './interfaces/users-repository.interface';

@Injectable()
export class UsersService implements IUsersService {
  constructor(
    @Inject(USERS_REPOSITORY)
    private readonly usersRepository: IUsersRepository,
  ) {}

  async create(
    name: string,
    email: string,
    hashedPassword: string,
  ): Promise<UserDocument> {
    return this.usersRepository.create({
      name,
      email,
      password: hashedPassword,
    });
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.usersRepository.findByEmail(email);
  }

  async findById(id: string): Promise<UserDocument | null> {
    return this.usersRepository.findById(id);
  }

  async updatePassword(
    email: string,
    hashedPassword: string,
  ): Promise<UserDocument | null> {
    return this.usersRepository.findOneAndUpdate(
      { email },
      { password: hashedPassword },
    );
  }
}
