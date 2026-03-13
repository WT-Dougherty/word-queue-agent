import { IsNotEmpty, IsString } from 'class-validator';

export class AgentRequestDto {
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
