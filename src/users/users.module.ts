import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersRepository } from './users.repository';
import { User, UserSchema } from './entities/user.entity';
import { USERS_REPOSITORY, USERS_SERVICE } from './interfaces/di.tokens';
import { UsersService } from './users.service';

@Module({// class configuration 
  imports: [
    MongooseModule.forFeature([
        { name: User.name, schema: UserSchema }
    ]),
  ],
  providers: [
    { provide: USERS_SERVICE, useClass: UsersService },
    { provide: USERS_REPOSITORY, useClass: UsersRepository },
  ],
  exports: [USERS_SERVICE, USERS_REPOSITORY],
})
export class UsersModule {}
