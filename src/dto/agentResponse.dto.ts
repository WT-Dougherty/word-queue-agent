import { IsBoolean, IsNotEmpty } from 'class-validator';

export class AgentResponseDto {
  @IsNotEmpty()
  @IsBoolean()
  isValid: boolean;
}
