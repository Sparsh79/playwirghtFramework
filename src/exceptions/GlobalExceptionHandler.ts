import { ErrorHandler } from '../helpers/errorHandler';

export class GlobalExceptionHandler {
  static handle(error: unknown, context?: string): void {
    ErrorHandler.handleError(error, context);
    // Add more global handling logic if needed
  }
}
