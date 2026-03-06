import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  coldStart(): string {
    return 'Application is running.';
  }
}
