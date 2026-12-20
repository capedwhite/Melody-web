import { OmitType, PartialType } from '@nestjs/mapped-types';
import { IsEnum, IsOptional } from 'class-validator';
import { VerificationStatus } from '../entities/artist.entity.js';
import { CreateArtistDto } from './create-artist.dto.js';

export class UpdateArtistDto extends PartialType(
  OmitType(CreateArtistDto, [
    'username',
    'email',
    'password',
    'profile_image',
  ] as const),
  { skipNullProperties: false },
) {
  @IsOptional()
  @IsEnum(VerificationStatus)
  verification_status?: VerificationStatus;
}
