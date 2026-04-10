import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength, MaxLength } from 'class-validator';

export class ItemDto {
  @ApiProperty({ example: '1' })
  id!: string;

  @ApiProperty({ example: 'Welcome to Flui' })
  name!: string;

  @ApiProperty({ example: 'Your first demo item' })
  description!: string;

  @ApiProperty({ example: '2026-04-10T15:00:00.000Z' })
  createdAt!: string;
}

export class CreateItemDto {
  @ApiProperty({ minLength: 1, maxLength: 100 })
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  name!: string;

  @ApiProperty({ minLength: 1, maxLength: 500 })
  @IsString()
  @MinLength(1)
  @MaxLength(500)
  description!: string;
}
