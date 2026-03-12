import { Controller, Get, Post, HttpCode, Body } from '@nestjs/common';
import { AppService } from './app.service';
import { ResponseDto } from './dto/response.dto';
import { RequestDto } from './dto/request.dto';

@Controller('api/v1')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('coldstart')
  @HttpCode(200)
  coldStart(): string {
    return this.appService.coldStart();
  }

  @Get('key')
  @HttpCode(200)
  key(): string {
    return this.appService.key();
  }

  @Post('agent')
  @HttpCode(200)
  async agent(@Body() req: RequestDto): Promise<ResponseDto> {
    return this.appService.agent(req);
  }
}
