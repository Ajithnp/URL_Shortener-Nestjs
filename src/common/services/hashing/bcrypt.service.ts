import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { IHashingService } from './hashing.interface';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class BcryptService implements IHashingService {
  private readonly saltRounds: number;
  private readonly secretKey: string;

  constructor(private readonly configService: ConfigService) {
    this.saltRounds =
      this.configService.get<number>('security.bcryptSaltRounds') || 10;
    this.secretKey =
      this.configService.get<string>('security.passwordHashSecret') || '';
  }

  hash(plainText: string): Promise<string> {
    const passwordWithKey = plainText + this.secretKey;
    return bcrypt.hash(passwordWithKey, this.saltRounds);
  }

  compare(plainText: string, hashedText: string): Promise<boolean> {
    const passwordWithKey = plainText + this.secretKey;
    return bcrypt.compare(passwordWithKey, hashedText);
  }
}
