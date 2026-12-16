import { Injectable, LoggerService } from '@nestjs/common';

@Injectable()
export class AppLoggerService implements LoggerService {
  private readonly isProd = process.env.NODE_ENV === 'production';

  private write(level: string, message: unknown, context?: string, meta?: Record<string, unknown>) {
    const entry = {
      timestamp: new Date().toISOString(),
      level,
      context: context ?? 'App',
      message: typeof message === 'string' ? message : JSON.stringify(message),
      ...meta,
    };

    if (this.isProd) {
      process.stdout.write(JSON.stringify(entry) + '\n');
    } else {
      const prefix = `[${entry.timestamp}] [${level.toUpperCase()}] [${entry.context}]`;
      if (level === 'error') {
        console.error(prefix, entry.message, meta ?? '');
      } else if (level === 'warn') {
        console.warn(prefix, entry.message, meta ?? '');
      } else {
        console.log(prefix, entry.message, meta ? JSON.stringify(meta) : '');
      }
    }
  }

  log(message: unknown, context?: string) {
    this.write('info', message, context);
  }

  error(message: unknown, trace?: string, context?: string) {
    this.write('error', message, context, trace ? { trace } : undefined);
  }

  warn(message: unknown, context?: string) {
    this.write('warn', message, context);
  }

  debug(message: unknown, context?: string) {
    if (!this.isProd) {
      this.write('debug', message, context);
    }
  }

  verbose(message: unknown, context?: string) {
    if (!this.isProd) {
      this.write('verbose', message, context);
    }
  }

  audit(action: string, actorId: string, resource: string, details?: Record<string, unknown>) {
    this.write('audit', `${action} on ${resource}`, 'AuditLog', {
      actorId,
      action,
      resource,
      ...details,
    });
  }
}
