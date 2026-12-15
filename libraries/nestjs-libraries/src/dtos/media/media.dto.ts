import {
  ArrayMaxSize,
  IsArray,
  IsDefined,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  Matches,
  Max,
  Min,
  ValidateIf,
  Validate,
  ValidateNested,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { ValidUrlExtension, ValidUrlPath } from '@gitroom/helpers/utils/valid.url.path';

// People tagged on an image, x / y are relative positions (0 - 1) from the
// top left corner. Only providers that support it (Instagram feed images) use it.
export class ImageUserTag {
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().replace(/^@/, '') : value
  )
  @IsString()
  @Matches(/^[A-Za-z0-9._]{1,30}$/, {
    message: 'Use an Instagram username, not a URL or caption mention',
  })
  username: string;

  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(0)
  @Max(1)
  x: number;

  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(0)
  @Max(1)
  y: number;
}

export class MediaDto {
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(20)
  @Type(() => ImageUserTag)
  @ValidateNested({ each: true })
  user_tags?: ImageUserTag[];

  @IsString()
  @IsDefined()
  id: string;

  @IsString()
  @IsDefined()
  @Validate(ValidUrlPath)
  @Validate(ValidUrlExtension)
  path: string;

  @ValidateIf((o) => o.alt)
  @IsString()
  alt?: string;

  @ValidateIf((o) => o.thumbnail)
  @IsUrl()
  thumbnail?: string;
}
