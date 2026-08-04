import { IsUrl, IsOptional, IsString, Matches } from 'class-validator';

export class CreateLinkDto {
  @IsUrl({}, { message: 'Please provide a valid URL' })
  originalUrl: string;
}
