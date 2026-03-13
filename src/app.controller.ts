import { Controller, Get, Post, HttpCode, Body } from '@nestjs/common';
import { AppService } from './app.service';
import { AgentResponseDto } from './dto/agentResponse.dto';
import { AgentRequestDto } from './dto/agentRequest.dto';
import { WordRequestDto } from './dto/wordRequest.dto';
import { WordResponseDto } from './dto/wordResponse.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @HttpCode(200)
  coldStart(): string {
    return this.appService.coldStart();
  }

  @Post('word')
  @HttpCode(200)
  async word(@Body() req: WordRequestDto): Promise<WordResponseDto> {
    return this.appService.word(req);
  }

  // @Post('agent')
  // @HttpCode(200)
  // async agent(@Body() req: AgentRequestDto): Promise<AgentResponseDto> {
  //   return this.appService.agent(req);
  // }
}
