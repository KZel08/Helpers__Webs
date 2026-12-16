import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { SkipThrottle } from '@nestjs/throttler';

@ApiTags('Health')
@SkipThrottle()
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @ApiOperation({ summary: 'Health check' })
  @Get('health')
  healthCheck() {
    return this.appService.healthCheck();
  }

  @ApiOperation({ summary: 'Kubernetes liveness probe' })
  @Get('health/live')
  livenessCheck() {
    return this.appService.livenessCheck();
  }

  @ApiOperation({ summary: 'Kubernetes readiness probe' })
  @Get('health/ready')
  readinessCheck() {
    return this.appService.readinessCheck();
  }

  @ApiOperation({ summary: 'Service SLI/SLO metrics snapshot' })
  @Get('metrics')
  getMetrics() {
    return this.appService.getMetrics();
  }
}
