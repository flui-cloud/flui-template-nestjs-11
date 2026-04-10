import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

const startTime = Date.now();

@ApiTags('Health')
@Controller('health')
export class HealthController {
  @Get()
  @ApiOperation({ summary: 'Health check' })
  @ApiResponse({ status: 200, description: 'Service is healthy' })
  check(): {
    status: string;
    appName: string;
    version: string;
    uptime: number;
    timestamp: string;
  } {
    return {
      status: 'ok',
      appName: process.env.APP_NAME ?? 'Flui Demo NestJS',
      version: process.env.APP_VERSION ?? '1.0.0',
      uptime: Math.floor((Date.now() - startTime) / 1000),
      timestamp: new Date().toISOString(),
    };
  }
}
