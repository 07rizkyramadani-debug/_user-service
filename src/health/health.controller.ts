import { Controller, Get } from '@nestjs/common';

/** Health check sederhana, dipakai Product Service untuk memeriksa koneksi. */
@Controller('health')
export class HealthController {
  @Get()
  check() {
    return {
      status: 'ok',
      service: 'user-service',
      timestamp: new Date().toISOString(),
    };
  }
}
