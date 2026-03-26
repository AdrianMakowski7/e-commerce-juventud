import { IsString, IsOptional, IsInt, IsUrl } from 'class-validator';

export class UploadMediaDto {
  @IsString()
  filename: string;

  @IsString()
  path: string;

  @IsUrl()
  url: string;

  @IsString()
  mimeType: string;

  @IsInt()
  size: number;

  @IsOptional()
  @IsInt()
  width?: number;

  @IsOptional()
  @IsInt()
  height?: number;

  @IsOptional()
  @IsString()
  alt?: string;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  folderId?: string;
}

export class UpdateMediaDto {
  @IsOptional()
  @IsString()
  alt?: string;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  folderId?: string;
}

export class MediaQueryDto {
  @IsOptional()
  @IsString()
  mimeType?: string;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsString()
  folderId?: string;
}
