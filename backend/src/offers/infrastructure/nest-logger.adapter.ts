import { Logger } from '@nestjs/common';
import { ILogger } from '../domain/logger.interface';

/**
 * Infrastructure adapter that bridges the domain ILogger interface
 * to the NestJS Logger implementation.
 */
export class NestLoggerAdapter implements ILogger {
  private readonly logger: Logger;

  constructor(context: string) {
    this.logger = new Logger(context);
  }

  log(message: string): void {
    this.logger.log(message);
  }

  error(message: string, trace?: string): void {
    this.logger.error(message, trace);
  }

  warn(message: string): void {
    this.logger.warn(message);
  }
}
