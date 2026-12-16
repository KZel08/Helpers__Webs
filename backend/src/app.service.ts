import { Injectable, Optional, ServiceUnavailableException } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { MetricsRegistry } from './common/interceptors/observability.interceptor';

@Injectable()
export class AppService {
  constructor(@Optional() private readonly prisma?: PrismaService) {}

  healthCheck() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      version: process.env.npm_package_version ?? '1.0.0',
    };
  }

  livenessCheck() {
    return {
      status: 'alive',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      memoryMb: Math.round(process.memoryUsage().rss / 1024 / 1024),
    };
  }

  async readinessCheck() {
    if (this.prisma) {
      try {
        await this.prisma.$queryRaw`SELECT 1`;
      } catch {
        throw new ServiceUnavailableException('Database not ready');
      }
    }
    return {
      status: 'ready',
      database: this.prisma ? 'connected' : 'not_configured',
      timestamp: new Date().toISOString(),
    };
  }

  getMetrics() {
    return MetricsRegistry.getSnapshot();
  }
}
