import { Module } from '@nestjs/common';
import { BcryptService } from './hashing/bcrypt.service';
import { HASHING_SERVICE } from './hashing/hashing.di.token';


@Module({
  providers: [
    { provide: HASHING_SERVICE, useClass: BcryptService },
  ],
  exports: [HASHING_SERVICE],
})
export class HashingModule {}