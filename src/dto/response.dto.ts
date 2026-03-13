import { IsNotEmpty } from 'class-validator';

export class ResponseDto {
  @IsNotEmpty()
  isValid: boolean;
}
