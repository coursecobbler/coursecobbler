// 1. Imports: validators from class-validator, InteractionType from the generated Prisma client
import {
  IsNumber,
  Min,
  IsEnum,
  IsObject,
  IsBoolean,
  IsOptional,
} from 'class-validator';
import { InteractionType } from '../../generated/prisma/client';

// 2. export class CreateInteractionDto
export class CreateInteractionDto {
  // 3. time: a number, 0 or more
  @IsNumber()
  @Min(0)
  time: number;

  // 4. type: one of InteractionType
  @IsEnum(InteractionType)
  type: InteractionType;

  // 5. config: an object (per-type checks come later)
  @IsObject()
  config: object;

  // 6. required: optional boolean
  @IsOptional()
  @IsBoolean()
  required?: boolean;

  // 7. scored: optional boolean
  @IsOptional()
  @IsBoolean()
  scored?: boolean;

  // 8. points: optional number, 0 or more
  @IsOptional()
  @IsNumber()
  @Min(0)
  points?: number;
}
