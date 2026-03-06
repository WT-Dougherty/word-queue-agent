import { Controller, Get, HttpCode } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('api/v1')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('coldstart')
  @HttpCode(200)
  coldStart(): string {
    return this.appService.coldStart();
  }
}
