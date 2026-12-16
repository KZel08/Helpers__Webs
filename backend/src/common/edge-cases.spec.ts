import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  ServiceUnavailableException,
} from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { lastValueFrom, of, throwError } from 'rxjs';
import { AppService } from '../app.service';
import { CacheService } from './cache/cache.module';
import { PaginationQueryDto } from './dto/pagination.dto';
import { HttpExceptionFilter } from './filters/http-exception.filter';
import { FeatureFlagsService } from './flags/feature-flags.module';
import {
  IdempotencyInterceptor,
  MetricsRegistry,
  ObservabilityInterceptor,
} from './interceptors/observability.interceptor';
import { CircuitBreaker, withRetry, withTimeout } from './resilience/resilience';

describe('Platform Edge Cases', () => {
  describe('CircuitBreaker', () => {
    it('opens after threshold failures and rejects fast until reset timeout', async () => {
      const cb = new CircuitBreaker('razorpay', 2, 50);
      await expect(cb.execute(() => Promise.reject(new Error('503')))).rejects.toThrow('503');
      await expect(cb.execute(() => Promise.reject(new Error('503')))).rejects.toThrow('503');
      expect(cb.getState()).toBe('OPEN');

      await expect(cb.execute(() => Promise.resolve('ok'))).rejects.toThrow('CircuitBreaker[razorpay] is OPEN');

      await new Promise((r) => setTimeout(r, 60));
      await expect(cb.execute(() => Promise.resolve('recovered'))).resolves.toBe('recovered');
      expect(cb.getState()).toBe('CLOSED');
    });

    it('re-opens immediately if HALF_OPEN probe fails', async () => {
      const cb = new CircuitBreaker('cloudinary', 1, 20);
      await expect(cb.execute(() => Promise.reject(new Error('down')))).rejects.toThrow('down');
      await new Promise((r) => setTimeout(r, 30));
      await expect(cb.execute(() => Promise.reject(new Error('still down')))).rejects.toThrow('still down');
      expect(cb.getState()).toBe('OPEN');
    });
  });

  describe('withRetry & withTimeout', () => {
    it('retries transient errors and stops on non-retryable error', async () => {
      let attempts = 0;
      const result = await withRetry(
        async () => {
          attempts++;
          if (attempts < 3) throw new Error('ECONNRESET');
          return 'ok';
        },
        { retries: 3, baseDelayMs: 5, jitter: false },
      );
      expect(result).toBe('ok');
      expect(attempts).toBe(3);

      let nonRetryAttempts = 0;
      await expect(
        withRetry(
          async () => {
            nonRetryAttempts++;
            throw new BadRequestException('invalid input');
          },
          {
            retries: 3,
            baseDelayMs: 5,
            shouldRetry: (err) => !(err instanceof BadRequestException),
          },
        ),
      ).rejects.toThrow(BadRequestException);
      expect(nonRetryAttempts).toBe(1);
    });

    it('rejects slow promises exceeding timeout', async () => {
      await expect(
        withTimeout(new Promise((r) => setTimeout(() => r('late'), 100)), 15, 'ExternalAPI'),
      ).rejects.toThrow('ExternalAPI timed out after 15ms');
    });
  });

  describe('CacheService (TTL, Eviction, Prefix Invalidation)', () => {
    it('expires entries after TTL and invalidates by prefix', async () => {
      const cache = new CacheService();
      await cache.set('services:list:1', ['a'], 0.02);
      await cache.set('services:list:2', ['b'], 60);
      await cache.set('categories:all', ['c'], 60);

      await new Promise((r) => setTimeout(r, 30));
      expect(await cache.get('services:list:1')).toBeNull();
      expect(await cache.get('services:list:2')).toEqual(['b']);

      const removed = await cache.invalidatePrefix('services:');
      expect(removed).toBe(1);
      expect(await cache.get('services:list:2')).toBeNull();
      expect(await cache.get('categories:all')).toEqual(['c']);
    });

    it('calls loader only once on cache hit via getOrSet', async () => {
      const cache = new CacheService();
      let calls = 0;
      const loader = async () => {
        calls++;
        return { total: 42 };
      };
      expect(await cache.getOrSet('stats', 30, loader)).toEqual({ total: 42 });
      expect(await cache.getOrSet('stats', 30, loader)).toEqual({ total: 42 });
      expect(calls).toBe(1);
    });
  });

  describe('IdempotencyInterceptor', () => {
    it('replays cached response for duplicate Idempotency-Key on POST', async () => {
      const cache = new CacheService();
      const interceptor = new IdempotencyInterceptor(cache);
      let executions = 0;

      const ctx = {
        switchToHttp: () => ({
          getRequest: () => ({
            method: 'POST',
            path: '/api/bookings',
            headers: { 'idempotency-key': 'req-123' },
          }),
        }),
      } as unknown as ExecutionContext;

      const next: CallHandler = {
        handle: () => {
          executions++;
          return of({ bookingId: 'b-1' });
        },
      };

      const first = await lastValueFrom(await interceptor.intercept(ctx, next));
      const second = await lastValueFrom(await interceptor.intercept(ctx, next));

      expect(first).toEqual({ bookingId: 'b-1' });
      expect(second).toEqual({ bookingId: 'b-1' });
      expect(executions).toBe(1);
    });
  });

  describe('ObservabilityInterceptor & MetricsRegistry', () => {
    it('propagates X-Request-Id and records error metrics', async () => {
      const interceptor = new ObservabilityInterceptor();
      const setHeader = jest.fn();
      const ctx = {
        switchToHttp: () => ({
          getRequest: () => ({ method: 'GET', url: '/api/services', headers: { 'x-request-id': 'trace-abc' } }),
          getResponse: () => ({ statusCode: 500, setHeader }),
        }),
      } as unknown as ExecutionContext;

      const beforeErrors = MetricsRegistry.totalErrors;
      await expect(
        lastValueFrom(interceptor.intercept(ctx, { handle: () => throwError(() => new Error('boom')) })),
      ).rejects.toThrow('boom');

      expect(setHeader).toHaveBeenCalledWith('X-Request-Id', 'trace-abc');
      expect(MetricsRegistry.totalErrors).toBe(beforeErrors + 1);
    });
  });

  describe('Readiness Probe (DB Failure)', () => {
    it('throws 503 ServiceUnavailableException when database is unreachable', async () => {
      const failingPrisma = { $queryRaw: jest.fn().mockRejectedValue(new Error('ECONNREFUSED')) };
      const appService = new AppService(failingPrisma as never);
      await expect(appService.readinessCheck()).rejects.toThrow(ServiceUnavailableException);
    });
  });

  describe('PaginationQueryDto Validation', () => {
    it('rejects out-of-bounds limit and negative offset', async () => {
      const invalid = plainToInstance(PaginationQueryDto, { limit: 500, offset: -1 });
      const errors = await validate(invalid);
      expect(errors.length).toBeGreaterThanOrEqual(2);

      const valid = plainToInstance(PaginationQueryDto, { limit: 25, offset: 0, cursor: 'uuid-1' });
      expect(await validate(valid)).toHaveLength(0);
    });
  });

  describe('FeatureFlagsService & HttpExceptionFilter', () => {
    it('handles malformed FEATURE_FLAGS JSON gracefully', () => {
      const prev = process.env.FEATURE_FLAGS;
      process.env.FEATURE_FLAGS = '{invalid-json';
      const flags = new FeatureFlagsService();
      expect(flags.isEnabled('nonexistent', true)).toBe(true);
      process.env.FEATURE_FLAGS = prev;
    });

    it('hides internal error stack on unhandled 500 exceptions', () => {
      const filter = new HttpExceptionFilter();
      const json = jest.fn();
      const status = jest.fn().mockReturnValue({ json });
      const host = {
        switchToHttp: () => ({
          getResponse: () => ({ status }),
          getRequest: () => ({ url: '/api/test' }),
        }),
      } as unknown as ExecutionContext;

      filter.catch(new Error('sensitive DB connection string leaked'), host);
      expect(status).toHaveBeenCalledWith(500);
      expect(json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: false,
          message: 'Internal server error',
          error: null,
        }),
      );
    });
  });
});
