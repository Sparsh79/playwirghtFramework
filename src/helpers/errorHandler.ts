export class ErrorHandler {
  static handleError(error: unknown, context?: string): void {
    // Log error details
    console.error(`[Error]${context ? ` [${context}]` : ''}:`, error);

    // Optionally, you can add more logic here:
    // - Save error to a file
    // - Send error to a monitoring service
    // - Format error for reporting
  }
}
