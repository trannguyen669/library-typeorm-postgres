import { ArrayNotEmpty, IsArray, IsInt, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateBookDto {
  @IsString()
  title: string;

  @IsUUID()
  authorId: string;

  @IsArray()
  @ArrayNotEmpty()
  @IsUUID('4', { each: true })
  tagIds: string[];

  @IsOptional()
  @IsInt()
  publishedYear?: number;
}