// 1. Imports: validators from class-validator
import {
  IsInt,
  Min,
} from 'class-validator';


// 2. export class AnswerInteractionDto
export class AnswerInteractionDto {
  // 3. optionIndex: a number, 0 or more
  @IsInt()
  @Min(0)
  optionIndex: number;
}
