import { IsNotEmpty, IsString } from 'class-validator';

export class RequestDto {
  @IsNotEmpty()
  @IsString()
  word: string;

  @IsNotEmpty()
  @IsString()
  pos: string;

  @IsNotEmpty()
  @IsString()
  def: string;

  @IsNotEmpty()
  @IsString()
  user_def: string;
}
