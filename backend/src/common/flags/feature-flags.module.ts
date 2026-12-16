import { Global, Injectable, Module } from '@nestjs/common';

@Injectable()
export class FeatureFlagsService {
  private readonly flags: Record<string, boolean>;

  constructor() {
    let parsed: Record<string, boolean> = {};
    if (process.env.FEATURE_FLAGS) {
      try {
        parsed = JSON.parse(process.env.FEATURE_FLAGS) as Record<string, boolean>;
      } catch {
        parsed = {};
      }
    }
    this.flags = {
      enableRedisCache: process.env.FF_REDIS_CACHE === 'true',
      enableAuditLogs: process.env.FF_AUDIT_LOGS !== 'false',
      enableIdempotency: process.env.FF_IDEMPOTENCY !== 'false',
      ...parsed,
    };
  }

  isEnabled(flag: string, defaultValue = false): boolean {
    return this.flags[flag] ?? defaultValue;
  }

  getAll(): Record<string, boolean> {
    return { ...this.flags };
  }
}

@Global()
@Module({
  providers: [FeatureFlagsService],
  exports: [FeatureFlagsService],
})
export class FeatureFlagsModule {}
