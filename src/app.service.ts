import { Injectable } from '@nestjs/common';
import { ResponseDto } from './dto/response.dto';
import { RequestDto } from './dto/request.dto';
import { Agent, tool, run } from '@openai/agents';
import { z } from 'zod';
import dotenv from 'dotenv';

@Injectable()
export class AppService {
  coldStart(): string {
    return 'Application is running.';
  }

  key(): string {
    dotenv.config();
    return process.env.DICTIONARY_API_KEY ?? 'API KEY NOT FOUND';
  }

  async agent(req: RequestDto): Promise<ResponseDto> {
    dotenv.config();

    const Output = z.boolean();

    const getWordTool = tool({
      name: 'get_word',
      description: 'Get the word being defined',
      parameters: z.object({}),
      async execute({}) {
        return req.word;
      },
    });

    const getPartOfSpeechTool = tool({
      name: 'get_part_of_speech',
      description: 'Get the part of speech of the word',
      parameters: z.object({}),
      async execute({}) {
        return req.pos;
      },
    });

    const getDefinitionTool = tool({
      name: 'get_definition',
      description: 'Get the correct definition of the word',
      parameters: z.object({}),
      async execute({}) {
        return req.def;
      },
    });

    const agent = new Agent({
      name: 'Dictionary Agent',
      instructions: `Validate whether a user-supplied definition accurately captures the given word's definition.

Input: word, partOfSpeech, definition, userDefinition. Use getWord, getPartOfSpeech, and getDefinition tools.

Validate as "true" if the user definition:
- Captures the core meaning
- Contains no major factual errors
- Is semantically compatible with the part of speech
- Is correct even if paraphrased, simplified, or partially stated

Validate as "false" if the user definition:
- Contradicts or fundamentally misses the core meaning
- Contains major factual errors
- Is unrelated to the actual definition

Return ONLY a boolean.`,
      model: 'gpt-4o',
      tools: [getWordTool, getPartOfSpeechTool, getDefinitionTool],
      outputType: z.object({ isValid: z.boolean() }),
    });

    const result = await run(agent, req.user_def);
    return {
      isValid: result.finalOutput?.isValid ?? true,
    };
  }
}
