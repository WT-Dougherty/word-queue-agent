import { IsNotEmpty, IsString } from 'class-validator';

export class WordResponseDto {
  @IsNotEmpty()
  @IsString()
  word: string;

  @IsNotEmpty()
  @IsString()
  partOfSpeech: string;

  @IsNotEmpty()
  @IsString()
  definition: string;
}
