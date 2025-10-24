# Centralized Error Handling Mechanism in Playwright Framework

## Introduction
Centralized error handling is a design pattern that ensures all errors in the project are managed, logged, and processed through a single, unified system. This makes debugging easier, improves maintainability, and allows for advanced features like monitoring and notifications.

---

## Why Use a Global Exception Handler?

**Traditional error handling** often involves using `try/catch` blocks scattered throughout the codebase. This can lead to:
- Inconsistent error logging
- Missed errors
- Difficult debugging and maintenance

**Global Exception Handler** solves these problems by:
- Routing all errors through a single handler
- Ensuring consistent logging and processing
- Making it easy to extend error handling (e.g., notifications, saving to files)
- Improving code readability and maintainability

---

## Main Components

### 1. ErrorHandler (`src/helpers/errorHandler.ts`)
- Central utility for logging and processing errors
- Formats error messages
- Can be extended to save errors to files or notify monitoring services

**Example:**
```typescript
export class ErrorHandler {
  static handleError(error: unknown, context?: string): void {
    console.error(`[Error]${context ? ` [${context}]` : ''}:`, error);
    // Extend with file saving, notifications, etc.
  }
}
```

---

### 2. GlobalExceptionHandler (`src/exception/GlobalExceptionHandler.ts`)
- Receives all errors from pages, helpers, and tests
- Calls `ErrorHandler` for actual processing
- Can be extended for custom error mapping or suppression

**Example:**
```typescript
export class GlobalExceptionHandler {
  static handle(error: unknown, context?: string): void {
    ErrorHandler.handleError(error, context);
  }
}
```

---

### 3. Custom Exception Classes
- Page-specific exceptions for more granular error handling
- Examples: `LoginException`, `DashboardException`, `ProfileException`

**Example:**
```typescript
export class LoginException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'LoginException';
  }
}
```

---

### 4. Usage in Pages and Tests
- Wrap logic in `try/catch` blocks
- Throw custom exceptions for specific errors
- Route all errors to `GlobalExceptionHandler`

**Example in a Page:**
```typescript
try {
  // ...page logic...
} catch (error) {
  GlobalExceptionHandler.handle(new LoginException('Login failed'), 'LoginPage.login');
  throw error;
}
```

**Example in a Test:**
```typescript
try {
  // ...test steps...
} catch (error) {
  GlobalExceptionHandler.handle(error, 'Login test');
  throw error;
}
```

---

## Workflow Summary
1. Error occurs in a page, tests, or helper
2. Custom exception is thrown (if relevant)
3. Error is caught in a `try/catch` block
4. `GlobalExceptionHandler.handle` is called
5. `ErrorHandler.handleError` logs/processes the error
6. Test fails if error is rethrown, ensuring visibility in reports

---

## Error Handling Flow (Step-by-Step)

1. **Error Occurs**
   - An error happens in a page, helper, or test (e.g., login fails).
2. **Custom Exception Thrown (Optional)**
   - A page-specific exception like `LoginException` is thrown for clarity.
3. **Error Caught in try/catch Block**
   - The error is caught in a `try/catch` block in the page or test file.
4. **GlobalExceptionHandler Invoked**
   - The catch block calls `GlobalExceptionHandler.handle(error, context)`.
5. **ErrorHandler Processes Error**
   - `GlobalExceptionHandler` calls `ErrorHandler.handleError()` to log and process the error.
6. **Error Logging/Notification**
   - Error details are logged, and optionally saved or sent to monitoring services.
7. **Test Fails (if error rethrown)**
   - The error is rethrown to ensure the test fails and the error is visible in reports.

---

### Visual Flow

```
[Error Occurs]
      ↓
[Custom Exception Thrown] (optional)
      ↓
[try/catch Block]
      ↓
[GlobalExceptionHandler.handle()]
      ↓
[ErrorHandler.handleError()]
      ↓
[Log/Notify/Save Error]
      ↓
[Test Fails]
```

---

## How Does GlobalExceptionHandler Work With Custom Exceptions?

- You create custom exceptions (like `LoginException`) for specific error scenarios.
- When an error occurs, you throw a custom exception.
- You catch the exception in a `try/catch` block.
- In the `catch`, you call `GlobalExceptionHandler.handle(error, context)`, passing the error (which could be your custom exception).
- `GlobalExceptionHandler` does not need to know the type of error—it just receives and processes it (usually by logging).

**Analogy:**
> Think of `GlobalExceptionHandler` as a mailroom. You send different types of mail (errors). The mailroom receives all mail, no matter the type, and processes each mail the same way (logs it, saves it, etc.).

**Key Point:**
- You do NOT need to register or list custom exceptions inside `GlobalExceptionHandler`.
- You just throw them and pass them to the handler when caught.

---

## Benefits
- Consistent error handling across the project
- Easier debugging and maintenance
- Extensible for future needs (monitoring, notifications)
- Improved code readability

---

## Reference
For more details, see the implementation in:
- [`src/helpers/errorHandler.ts`](src/helpers/errorHandler.ts)
- [`src/exception/GlobalExceptionHandler.ts`](src/exception/GlobalExceptionHandler.ts)
- [`src/exception/LoginException.ts`](src/exception/LoginException.ts)
- [`src/exception/DashboardException.ts`](src/exception/DashboardException.ts)
- [`src/exception/ProfileException.ts`](src/exception/ProfileException.ts)

---

## Conclusion
Centralized error handling is a best practice for modern test automation frameworks. It makes your codebase robust, maintainable, and ready for future enhancements.