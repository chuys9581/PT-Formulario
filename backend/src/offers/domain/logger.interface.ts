/**
 * Domain-level logger abstraction.
 * Decouples the application layer from NestJS Logger specifics.
 */
export interface ILogger {
  log(message: string): void;
  error(message: string, trace?: string): void;
  warn(message: string): void;
}
