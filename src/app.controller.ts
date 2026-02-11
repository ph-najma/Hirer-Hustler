import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {

  @Get()
  getHome() {
    return {
      message: 'Hirer-Hustler API Running 🚀'
    };
  }

  @Get('health')
  healthCheck() {
    return { status: 'OK' };
  }
}
