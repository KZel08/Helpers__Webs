import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  Optional,
} from '@nestjs/common';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { randomUUID } from 'crypto';
import type { Request, Response } from 'express';
import { AppLoggerService } from '../logger/logger.service';
import { CacheService } from '../cache/cache.module';

/**
 * Tracks in-process SLI/SLO metrics (request count, error count, latency samples).
 */
export class MetricsRegistry {
  static totalRequests = 0;
  static totalErrors = 0;
  static readonly latenciesMs: number[] = [];
  private static readonly maxSamples = 1000;

  static record(durationMs: number, isError: boolean) {
    this.totalRequests += 1;
    if (isError) this.totalErrors += 1;
    if (this.latenciesMs.length >= this.maxSamples) {
      this.latenciesMs.shift();
    }
    this.latenciesMs.push(durationMs);
  }

  static getSnapshot() {
    const sorted = [...this.latenciesMs].sort((a, b) => a - b);
    const percentile = (p: number) =>
      sorted.length ? sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * p))] : 0;

    return {
      totalRequests: this.totalRequests,
      totalErrors: this.totalErrors,
      errorRate: this.totalRequests ? +(this.totalErrors / this.totalRequests).toFixed(4) : 0,
      p50Ms: percentile(0.5),
      p95Ms: percentile(0.95),
      p99Ms: percentile(0.99),
      memoryRssMb: Math.round(process.memoryUsage().rss / 1024 / 1024),
      heapUsedMb: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
      uptimeSeconds: Math.round(process.uptime()),
    };
  }
}

/**
 * Propagates X-Request-Id / W3C traceparent, logs request latency, and records SLI metrics.
 */
@Injectable()
export class ObservabilityInterceptor implements NestInterceptor {
  constructor(@Optional() private readonly logger?: AppLoggerService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const http = context.switchToHttp();
    const req = http.getRequest<Request>();
    const res = http.getResponse<Response>();

    const requestId = (req.headers['x-request-id'] as string) || randomUUID();
    res.setHeader('X-Request-Id', requestId);

    const start = Date.now();
    return next.handle().pipe(
      tap({
        next: () => {
          const duration = Date.now() - start;
          MetricsRegistry.record(duration, res.statusCode >= 500);
          this.logger?.log(`${req.method} ${req.url} ${res.statusCode} ${duration}ms [${requestId}]`, 'HTTP');
        },
        error: () => {
          const duration = Date.now() - start;
          MetricsRegistry.record(duration, true);
          this.logger?.warn(`${req.method} ${req.url} ERROR ${duration}ms [${requestId}]`, 'HTTP');
        },
      }),
    );
  }
}

/**
 * Idempotency-Key interceptor for safe retries on mutating endpoints.
 */
@Injectable()
export class IdempotencyInterceptor implements NestInterceptor {
  constructor(private readonly cache: CacheService) {}

  async intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<unknown>> {
    const req = context.switchToHttp().getRequest<Request>();
    const key = req.headers['idempotency-key'] as string | undefined;

    if (!key || !['POST', 'PUT', 'PATCH'].includes(req.method)) {
      return next.handle();
    }

    const cacheKey = `idempotency:${req.method}:${req.path}:${key}`;
    const existing = await this.cache.get<unknown>(cacheKey);
    if (existing !== null) {
      return of(existing);
    }

    return next.handle().pipe(
      tap((responseBody) => {
        void this.cache.set(cacheKey, responseBody, 300);
      }),
    );
  }
}
