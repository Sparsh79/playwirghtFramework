# Playwright TypeScript Automation Framework

A modern, robust, and scalable Playwright automation framework built with TypeScript for web application testing. This framework follows best practices for maintainability, reliability, and ease of use.

## Quick Start

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>

```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
# Install all browsers
npx playwright install

# Or install specific browsers
npx playwright install chromium firefox webkit msedge
```

### Running Tests

```bash
# Run all tests (Chrome by default)
npm test

# Run tests in headed mode (browser visible)
npm run test:headed

# Run tests with debug mode
npm run test:debug

# Run tests with UI mode
npm run test:ui

# Run tests in specific browsers
npm run test:chrome     # Chrome (default)
npm run test:firefox    # Firefox
npm run test:edge       # Microsoft Edge
npm run test:safari     # Safari (WebKit)
npm run test:all-browsers # All browsers

# Run specific test categories
npm run test:smoke      # Smoke tests only
npm run test:regression # Regression tests only
npm run test:critical   # Critical tests only
npm run test:e2e        # End-to-end tests only
```

## Project Structure

```
playwright_proposal_framework/
├── src/
│   ├── components/          # Reusable component classes
│   │   ├── Header.ts
│   │   ├── Modal.ts
│   │   ├── Notification.ts
│   │   └── Sidebar.ts
│   ├── constants/           # Application constants
│   │   ├── messages.ts      # Test messages and validation text
│   │   ├── selectors.ts     # CSS selector constants
│   │   ├── testData.ts      # Static test data
│   │   └── urls.ts          # Application URLs
│   ├── fixtures/            # Test data and factory classes
│   │   ├── products.json    # Product test data
│   │   ├── users.json       # User test data
│   │   ├── testDataFactory.ts # Dynamic test data generation
│   │   └── types.ts         # TypeScript type definitions
│   ├── helpers/             # Utility functions
│   │   ├── dateHelper.ts    # Date manipulation utilities
│   │   ├── logger.ts        # Logging configuration
│   │   └── waitHelper.ts    # Wait and retry utilities
│   └── pages/               # Page Object Model classes
│       ├── BasePage.ts      # Base page class
│       ├── DashboardPage.ts # Dashboard page actions
│       ├── LoginPage.ts     # Login page actions
│       └── ProfilePage.ts   # Profile page actions
├── tests/                   # Test specifications
│   ├── auth/
│   │   └── login.spec.ts    # Authentication tests
│   ├── dashboard/
│   │   └── overview.spec.ts # Dashboard tests
│   ├── e2e/
│   │   └── userJourney.spec.ts # End-to-end scenarios
│   ├── profile/
│   │   └── editProfile.spec.ts # Profile management tests
│   └── allTests.spec.ts     # Comprehensive test suite
├── .env                     # Environment configuration
├── playwright.config.ts     # Playwright configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Project dependencies and scripts
```

## Framework Architecture

### Page Object Model (POM)

The framework implements the Page Object Model pattern with TypeScript for better maintainability and type safety:

```typescript
// Example: LoginPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private emailInput: Locator;
  private passwordInput: Locator;
  private loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('input[type="email"], input[name="email"]');
    this.passwordInput = page.locator('input[type="password"]');
    this.loginButton = page.locator('button[type="submit"]');
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
```

### CSS Selector Strategy

The framework exclusively uses, but not limited to, CSS selectors for maximum performance and reliability:

- **Primary selectors**: Specific attributes (`input[name="email"]`)
- **Fallback selectors**: ID and class selectors (`#email`, `.email-input`)
- **Generic selectors**: Type and content-based (`input[type="email"]`)

### Single Browser Approach

- **One file, one browser**: Each test file runs in a single Chromium instance
- **No cross-browser overhead**: Faster execution and reduced complexity
- **Consistent environment**: Reliable test results across runs

### TypeScript Benefits

- **Type safety**: Compile-time error detection
- **IntelliSense**: Enhanced IDE support
- **Better refactoring**: Safe code modifications
- **Self-documenting**: Clear interfaces and return types

## Configuration

### Environment Configuration (.env)

```env
# Application URL 
BASE_URL=http://localhost:3000

# Test Execution Settings
HEADLESS=false

# Test Configuration
TIMEOUT=60000
EXPECT_TIMEOUT=10000
```

### Playwright Configuration

The framework is configured for:
- **Multi-browser support**: Chrome (default), Firefox, Edge, Safari
- **Environment-based selection**: Choose browser via environment variables
- **Parallel execution**: Tests run in parallel for speed
- **Comprehensive reporting**: HTML, JSON, JUnit, and Allure reports
- **Failure artifacts**: Screenshots, videos, and traces on failure

For detailed configuration information, see [CONFIGURATION.md](./CONFIGURATION.md).

## Test Categories and Tags

Tests are organized with tags for easy filtering:

- `@smoke`: Critical functionality tests
- `@regression`: Comprehensive feature tests
- `@critical`: High-priority business logic tests
- `@e2e`: End-to-end user journey tests

## Development Guidelines

### Writing New Tests

1. **Create page objects first**:
```typescript
// pages/NewPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class NewPage extends BasePage {
  private readonly element: Locator;

  constructor(page: Page) {
    super(page);
    this.element = page.locator('.element-selector');
  }

  async performAction(): Promise<void> {
    await this.element.click();
  }
}
```

2. **Write type-safe tests**:
```typescript
// tests/new-feature.spec.ts
import { test, expect } from '@playwright/test';
import { NewPage } from '@pages/NewPage';

test.describe('New Feature', () => {
  let newPage: NewPage;

  test.beforeEach(async ({ page }) => {
    newPage = new NewPage(page);
    await newPage.navigate('/new-feature');
  });

  test('should perform action successfully', async () => {
    await newPage.performAction();
    expect(await newPage.isActionComplete()).toBeTruthy();
  });
});
```

### CSS Selector Best Practices

1. **Use multiple fallback selectors**:
```typescript
this.element = page.locator('
  input[data-testid="email"],
  input[name="email"],
  #email,
  .email-input,
  input[type="email"]
');
```

2. **Prefer stable attributes**:
   - `data-testid` (most stable)
   - `name` and `id` attributes
   - CSS classes (less stable)
   - Content-based selectors (least stable)

3. **Avoid dynamic content**:
   - Don't use changing text or IDs
   - Prefer structural selectors

### Data Management

1. **Use typed fixtures**:
```typescript
import { validUsers, invalidUsers } from '@fixtures/types';

const user = validUsers.validUser;
await loginPage.login(user.email, user.password);
```

2. **Generate dynamic data**:
```typescript
import { TestDataFactory } from '@fixtures/testDataFactory';

const user = TestDataFactory.generateUser();
const product = TestDataFactory.generateProduct();
```

## Reporting

### Available Reports

1. **HTML Report**: Interactive browser-based report
   - Location: `reports/html/index.html`
   - Command: `npm run report`

2. **Allure Report**: Professional test reporting
   - Generate: `npm run allure:generate`
   - Open: `npm run allure:open`
   - Serve: `npm run allure:serve`

3. **JSON Report**: Machine-readable results
   - Location: `reports/results.json`

4. **JUnit Report**: CI/CD integration
   - Location: `reports/junit.xml`

### Debugging

1. **Debug mode**: Step through tests
```bash
npm run test:debug
```

2. **UI mode**: Visual test runner
```bash
npm run test:ui
```

3. **Screenshots**: Automatic on failure
   - Location: `test-results/[test-name]/test-failed-*.png`

4. **Videos**: Recording on failure
   - Location: `test-results/[test-name]/video.webm`


## Troubleshooting

### Common Issues

1. **Element not found**:
   - Check if CSS selectors match the application
   - Verify element is visible before interaction
   - Add explicit waits if needed

2. **Test timeouts**:
   - Increase timeout in playwright.config.ts
   - Check for slow network conditions
   - Verify localhost application is running

3. **Type errors**:
   - Run `npm run typecheck` to verify TypeScript
   - Ensure all imports use correct paths
   - Check interface definitions match usage

### Best Practices

1. **Keep selectors simple and robust**
2. **Use explicit waits over implicit delays**
3. **Write descriptive test names and assertions**
4. **Maintain independent test cases**
5. **Clean up test data appropriately**

## 🔧 Code Quality Tools

### ESLint Configuration

The framework uses ESLint for maintaining code quality and consistency:

```bash
# Check code quality
npm run lint

# Fix auto-fixable issues
npm run lint:fix
```

**ESLint Features:**
- TypeScript-specific rules for type safety
- Playwright-specific best practices
- Code style enforcement
- Import/export validation
- Test-specific rule overrides

### Prettier Configuration

Prettier handles automatic code formatting:

```bash
# Format all files
npm run format

# Check formatting without changing files
npm run format:check
```

**Prettier Features:**
- Consistent code formatting across the team
- TypeScript support
- Automatic formatting on save (with IDE integration)
- Custom rules for different file types (JSON, Markdown, YAML)

### Pre-commit Integration (Recommended)

Consider adding pre-commit hooks for automatic quality checks:

```bash
# Install husky for git hooks
npm install --save-dev husky

# Add pre-commit hook
npx husky add .husky/pre-commit "npm run lint && npm run format:check && npm run typecheck"
```

## Documentation

- **[CONFIGURATION.md](./CONFIGURATION.md)**: Detailed configuration guide
- **README.md**: Quick start and overview (this file)

## Multi-Browser Testing

The framework supports testing across multiple browsers with simple commands:

```bash
# Test in Chrome (default)
npm run test:chrome

# Test in Firefox
npm run test:firefox

# Test in Microsoft Edge
npm run test:edge

# Test in Safari (WebKit)
npm run test:safari

# Test across all browsers
npm run test:all-browsers
```

Browser selection is controlled by the `BROWSER` environment variable:
- `chrome` (default)
- `firefox` 
- `edge`
- `safari`
- `all`

## Centralized Error Handling 

This project uses a centralized error handling mechanism for all pages, helpers, and tests. This approach ensures consistent error logging, easier debugging, and better maintainability compared to traditional scattered try/catch error handling.

For a detailed explanation of the workflow and benefits, see [CENTRALIZED_ERROR_HANDLING.md](CENTRALIZED_ERROR_HANDLING.md).

## Additional Resources

- [Playwright Documentation](https://playwright.dev/docs/intro)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)
- [CSS Selectors Reference](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Selectors)
- [ESLint Rules](https://eslint.org/docs/rules/)
- [Prettier Configuration](https://prettier.io/docs/en/configuration.html)
