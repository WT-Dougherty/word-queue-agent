import { IsNotEmpty, IsString } from 'class-validator';

export class WordRequestDto {
  @IsNotEmpty()
  @IsString()
  word: string;
}
