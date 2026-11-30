import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Kevin Sanchez';
  }

  getHealth(): string {
    return 'OK';
  }
}
