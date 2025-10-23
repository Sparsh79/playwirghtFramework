# Framework Configuration Guide

This document explains in detail how the Playwright TypeScript automation framework is configured and how all components work together.

## Configuration Files Overview

The framework uses several configuration files that control different aspects of the testing environment:

```
playwright_proposal_framework/
├── .env                     # Environment variables
├── .eslintrc.js            # ESLint configuration for code quality
├── .prettierrc.js          # Prettier configuration for code formatting
├── .prettierignore         # Files to ignore during formatting
├── playwright.config.ts    # Playwright test configuration
├── tsconfig.json          # TypeScript compiler configuration
└── package.json           # Dependencies and scripts
```

## Core Configuration Files

### 1. Playwright Configuration (`playwright.config.ts`)

This is the heart of the testing framework configuration.

```typescript
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: './.env' });

export default defineConfig({
  // Test directory
  testDir: './tests',
  
  // Test timeout
  timeout: 60000,
  
  // Expect timeout
  expect: {
    timeout: 10000,
  },
  
  // Run tests in files in parallel
  fullyParallel: true,
  
  // Retry configuration
  retries: process.env.CI ? 2 : 0,
  
  // Number of parallel workers
  workers: process.env.CI ? 2 : 1,
  
  // Reporter configuration
  reporter: [
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['json', { outputFile: 'reports/results.json' }],
    ['junit', { outputFile: 'reports/junit.xml' }],
    ['list'],
    ['allure-playwright', { outputFolder: 'reports/allure-results' }]
  ],

  // Global configuration
  use: {
    baseURL: 'http://localhost:3000',
    headless: process.env.HEADLESS === 'true',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
    actionTimeout: 15000,
    navigationTimeout: 30000,
    viewport: { width: 1920, height: 1080 },
    ignoreHTTPSErrors: true,
    locale: 'en-US',
    timezoneId: 'America/New_York',
  },

  // Browser projects - configurable via BROWSER environment variable
  projects: (() => {
    const browser = process.env.BROWSER || 'chrome';
    const projects = [];
    
    // Chrome (Default)
    if (browser === 'chrome' || browser === 'all') {
      projects.push({
        name: 'chromium',
        use: { 
          ...devices['Desktop Chrome'],
          channel: 'chromium'
        },
      });
    }
    
    // Firefox
    if (browser === 'firefox' || browser === 'all') {
      projects.push({
        name: 'firefox',
        use: { ...devices['Desktop Firefox'] },
      });
    }
    
    // Microsoft Edge
    if (browser === 'edge' || browser === 'all') {
      projects.push({
        name: 'edge',
        use: { 
          ...devices['Desktop Edge'],
          channel: 'msedge'
        },
      });
    }
    
    // Safari (WebKit)
    if (browser === 'safari' || browser === 'all') {
      projects.push({
        name: 'webkit',
        use: { ...devices['Desktop Safari'] },
      });
    }
    
    return projects;
  })(),

  // Web server configuration for localhost
  webServer: {
    command: 'echo "Assuming localhost server is running on port 3000"',
    port: 3000,
    timeout: 5000,
    reuseExistingServer: true,
  },
});
```

#### Key Configuration Sections:

**Test Execution:**
- `testDir`: Specifies the directory containing test files
- `timeout`: Maximum time for a single test (60 seconds)
- `expect.timeout`: Maximum time for assertions (10 seconds)
- `fullyParallel`: Enables parallel execution of test files
- `retries`: Number of retry attempts on failure (2 in CI, 0 locally)
- `workers`: Number of parallel workers (2 in CI, 1 locally)

**Browser Configuration:**
- Dynamic browser selection based on `BROWSER` environment variable
- Chrome is the default browser (`chromium` project)
- Supports Firefox, Edge, and Safari through environment variables
- Uses Playwright's device configurations for consistent behavior

**Global Use Configuration:**
- `baseURL`: Default URL for navigation (`http://localhost:3000`)
- `headless`: Browser visibility mode (controlled by environment)
- `screenshot`: Capture screenshots only on test failures
- `video`: Record videos only when tests fail and retry
- `trace`: Generate traces on first retry for debugging
- `actionTimeout`: Maximum time for actions like click, fill (15 seconds)
- `navigationTimeout`: Maximum time for page navigation (30 seconds)
- `viewport`: Browser window size (1920x1080)

**Reporting:**
- HTML report with interactive interface
- JSON report for programmatic access
- JUnit XML for CI/CD integration
- Console list output for immediate feedback
- Allure reporting for advanced analytics

### 2. Environment Configuration (`.env`)

Controls runtime behavior through environment variables:

```env
# Application URL - Single localhost environment
BASE_URL=http://localhost:3000

# Browser Configuration
# Options: chrome (default), firefox, edge, safari, all
BROWSER=chrome

# Test Execution Settings
HEADLESS=false

# Test Configuration
TIMEOUT=60000
EXPECT_TIMEOUT=10000
```

**Environment Variables Explained:**

- `BASE_URL`: The base URL for the application under test
- `BROWSER`: Which browser(s) to use for testing
- `HEADLESS`: Whether to run tests in headless mode (true/false)
- `TIMEOUT`: Global test timeout in milliseconds
- `EXPECT_TIMEOUT`: Assertion timeout in milliseconds

### 3. TypeScript Configuration (`tsconfig.json`)

Configures TypeScript compilation and type checking:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "node",
    "lib": ["ES2022", "DOM"],
    "allowJs": true,
    "outDir": "./dist",
    "rootDir": "./",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "allowSyntheticDefaultImports": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@tests/*": ["./tests/*"],
      "@fixtures/*": ["./src/fixtures/*"],
      "@pages/*": ["./src/pages/*"],
      "@components/*": ["./src/components/*"],
      "@helpers/*": ["./src/helpers/*"],
      "@constants/*": ["./src/constants/*"]
    }
  },
  "include": [
    "src/**/*",
    "tests/**/*",
    "*.ts",
    "*.js"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "reports",
    "test-results",
    "allure-results",
    "screenshots",
    "videos"
  ]
}
```

**Key TypeScript Features:**

- **Path Aliases**: Simplified imports using `@` prefix (e.g., `@pages/LoginPage`)
- **Strict Mode**: Maximum type safety with strict type checking
- **Module Resolution**: Node.js style module resolution
- **JSON Support**: Direct import of JSON files with type safety
- **ES2022 Target**: Modern JavaScript features support
- **No Emit**: Compilation for type checking only (no output files)

## Code Quality Configuration

### 4. ESLint Configuration (`.eslintrc.js`)

Enforces code quality and consistency standards:

```javascript
module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: [
    'eslint:recommended',
    '@typescript-eslint/recommended',
    'plugin:playwright/recommended',
    'prettier'
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    project: './tsconfig.json'
  },
  plugins: [
    '@typescript-eslint',
    'playwright'
  ],
  rules: {
    // TypeScript specific rules
    '@typescript-eslint/no-unused-vars': 'error',
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/explicit-function-return-type': 'error',
    '@typescript-eslint/no-non-null-assertion': 'warn',
    '@typescript-eslint/prefer-const': 'error',
    
    // Playwright specific rules
    'playwright/expect-expect': 'error',
    'playwright/no-conditional-in-test': 'error',
    'playwright/no-element-handle': 'error',
    'playwright/no-wait-for-timeout': 'error',
    'playwright/prefer-strict-equal': 'error',
    'playwright/require-top-level-describe': 'error',
    
    // Code style rules
    'prefer-const': 'error',
    'no-var': 'error',
    'quotes': ['error', 'single'],
    'semi': ['error', 'always'],
    'indent': ['error', 2],
    'max-len': ['warn', { code: 120 }]
  }
};
```

**ESLint Rule Categories:**

1. **TypeScript Rules**: Type safety and TypeScript best practices
2. **Playwright Rules**: Test-specific best practices and anti-patterns
3. **Code Style Rules**: Consistent formatting and coding standards
4. **General Rules**: JavaScript best practices and error prevention

### 5. Prettier Configuration (`.prettierrc.js`)

Handles automatic code formatting:

```javascript
module.exports = {
  // Basic formatting
  semi: true,
  singleQuote: true,
  quoteProps: 'as-needed',
  trailingComma: 'none',
  
  // Indentation and spacing
  tabWidth: 2,
  useTabs: false,
  printWidth: 120,
  
  // Bracket spacing
  bracketSpacing: true,
  bracketSameLine: false,
  
  // Arrow functions
  arrowParens: 'avoid',
  
  // End of line
  endOfLine: 'lf',
  
  // TypeScript specific
  parser: 'typescript'
};
```

**Prettier Formatting Rules:**
- Single quotes for strings
- Semicolons required
- 2-space indentation
- 120 character line width
- No trailing commas
- Consistent bracket spacing

## Browser Configuration & Multi-Browser Support

### Browser Selection Mechanism

The framework supports multiple browsers through environment variable configuration:

```bash
# Run tests in Chrome (default)
npm test
# OR
npm run test:chrome
# OR
BROWSER=chrome npm test

# Run tests in Firefox
npm run test:firefox
# OR
BROWSER=firefox npm test

# Run tests in Edge
npm run test:edge
# OR
BROWSER=edge npm test

# Run tests in Safari
npm run test:safari
# OR
BROWSER=safari npm test

# Run tests in all browsers
npm run test:all-browsers
# OR
BROWSER=all npm test
```

### Browser Project Configuration

Each browser is configured as a separate Playwright project:

1. **Chrome (Chromium)**:
   - Uses `Desktop Chrome` device configuration
   - Channel: `chromium` for consistent behavior
   - Default browser if no `BROWSER` environment variable is set

2. **Firefox**:
   - Uses `Desktop Firefox` device configuration
   - Native Firefox browser engine

3. **Microsoft Edge**:
   - Uses `Desktop Edge` device configuration
   - Channel: `msedge` for the Edge browser

4. **Safari (WebKit)**:
   - Uses `Desktop Safari` device configuration
   - WebKit engine for Safari compatibility

### Browser Selection Logic

The browser selection is implemented through a dynamic function in `playwright.config.ts`:

```typescript
projects: (() => {
  const browser = process.env.BROWSER || 'chrome';
  const projects = [];
  
  if (browser === 'chrome' || browser === 'all') {
    projects.push({
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], channel: 'chromium' }
    });
  }
  
  // Similar logic for other browsers...
  
  return projects;
})()
```

This approach ensures:
- **Single browser execution** by default (Chrome)
- **Multi-browser support** when needed
- **Consistent device configurations** across browsers
- **Environment-based selection** for different scenarios

## Package.json Scripts

The `package.json` defines various npm scripts for different testing scenarios:

```json
{
  "scripts": {
    "test": "playwright test",
    "test:headed": "playwright test --headed",
    "test:debug": "playwright test --debug",
    "test:ui": "playwright test --ui",
    "test:chrome": "BROWSER=chrome playwright test",
    "test:firefox": "BROWSER=firefox playwright test",
    "test:edge": "BROWSER=edge playwright test",
    "test:safari": "BROWSER=safari playwright test",
    "test:all-browsers": "BROWSER=all playwright test",
    "test:smoke": "playwright test --grep @smoke",
    "test:regression": "playwright test --grep @regression",
    "test:critical": "playwright test --grep @critical",
    "test:e2e": "playwright test --grep @e2e",
    "test:parallel": "playwright test --workers=4",
    "test:serial": "playwright test --workers=1",
    "report": "playwright show-report",
    "allure:generate": "allure generate reports/allure-results --clean -o reports/allure-report",
    "allure:open": "allure open reports/allure-report",
    "allure:serve": "allure serve reports/allure-results",
    "typecheck": "tsc --noEmit",
    "lint": "eslint src/ tests/",
    "lint:fix": "eslint src/ tests/ --fix",
    "format": "prettier --write src/ tests/",
    "format:check": "prettier --check src/ tests/"
  }
}
```

**Script Categories:**

1. **Test Execution**: Basic test running commands
2. **Browser-Specific**: Commands for specific browsers
3. **Test Categories**: Scripts for different test types (smoke, regression, etc.)
4. **Development**: TypeScript checking, linting, and formatting
5. **Reporting**: Report generation and viewing

## Framework Architecture

### Page Object Model Implementation

The framework uses a hierarchical page object structure:

```
BasePage (Abstract base class)
├── LoginPage (Login functionality)
├── DashboardPage (Dashboard interactions)
└── ProfilePage (Profile management)
```

**BasePage.ts** provides common functionality:
- Navigation methods
- Screenshot capture
- Element waiting utilities
- Common interaction methods

**Specific Page Classes** inherit from BasePage and implement:
- Page-specific locators using CSS selectors
- Business logic methods
- Validation methods

### CSS Selector Strategy

The framework uses a robust CSS selector approach with multiple fallbacks:

```typescript
// Example from LoginPage.ts
this.emailInput = page.locator('input[type="email"], input[name="email"], #email, .email-input');
```

**Selector Priority:**
1. **Data attributes**: `[data-testid="email"]` (most stable)
2. **Semantic attributes**: `input[type="email"]`, `input[name="email"]`
3. **ID selectors**: `#email`
4. **Class selectors**: `.email-input`
5. **Content selectors**: `button:has-text("Login")` (least stable)

### TypeScript Integration

**Type Safety Features:**
- Interface definitions for all data structures
- Proper return type annotations for all methods
- Generic type support for reusable components
- Path aliases for clean imports

**Example Type Definitions:**
```typescript
// fixtures/types.ts
export interface UserData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface ProfileData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
}
```

### Test Data Management

**Static Data**: JSON files with typed interfaces
- `users.json`: Predefined user accounts
- `products.json`: Test product data

**Dynamic Data**: Factory pattern for generating test data
```typescript
// testDataFactory.ts
export class TestDataFactory {
  static generateUser(): User {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      password: faker.internet.password()
    };
  }
}
```

## Framework Workflow

### Test Execution Flow

1. **Configuration Loading**:
   - Environment variables loaded from `.env`
   - Playwright config processed
   - Browser projects determined

2. **Test Discovery**:
   - Files in `tests/` directory scanned
   - TypeScript compilation performed
   - Test metadata extracted

3. **Browser Initialization**:
   - Browser instance launched based on configuration
   - Page context created with global settings
   - Base URL and viewport configured

4. **Test Execution**:
   - Page objects instantiated with browser page
   - Test steps executed using page object methods
   - Assertions performed with Playwright expect

5. **Failure Handling**:
   - Screenshots captured on failure
   - Videos recorded for failed tests
   - Traces generated for debugging

6. **Report Generation**:
   - HTML report with interactive results
   - JSON data for programmatic access
   - JUnit XML for CI/CD integration
   - Allure report for detailed analytics

### Development Workflow

1. **Code Quality Checks**:
   ```bash
   npm run typecheck  # TypeScript compilation
   npm run lint       # ESLint code quality
   npm run format     # Prettier formatting
   ```

2. **Test Development**:
   - Write page objects first
   - Implement test logic
   - Add proper type annotations
   - Include test tags for categorization

3. **Test Execution**:
   ```bash
   npm test              # Default (Chrome)
   npm run test:headed   # Visible browser
   npm run test:debug    # Debug mode
   ```

4. **Multi-Browser Testing**:
   ```bash
   npm run test:firefox     # Firefox only
   npm run test:all-browsers # All browsers
   ```

## Advanced Configuration

### Custom Browser Configurations

You can extend browser configurations by modifying the projects array in `playwright.config.ts`:

```typescript
// Add mobile browser testing
if (browser === 'mobile' || browser === 'all') {
  projects.push({
    name: 'mobile-chrome',
    use: { ...devices['Pixel 5'] }
  });
}
```

### Environment-Specific Configurations

Create multiple environment files:
- `.env.development`
- `.env.staging`
- `.env.production`

Load specific environments:
```typescript
dotenv.config({ 
  path: `./.env.${process.env.NODE_ENV || 'development'}` 
});
```

### Custom Reporting

Add custom reporters to the configuration:

```typescript
reporter: [
  ['html'],
  ['./custom-reporter.js'],
  ['github'] // For GitHub Actions
]
```

## 🚨 Troubleshooting Configuration Issues

### Common Problems and Solutions

1. **TypeScript Compilation Errors**:
   ```bash
   npm run typecheck
   # Check tsconfig.json paths
   # Verify import statements
   ```

2. **ESLint Rule Conflicts**:
   ```bash
   npm run lint
   # Check .eslintrc.js configuration
   # Disable specific rules if needed
   ```

3. **Browser Launch Failures**:
   ```bash
   npx playwright install
   # Ensure all browsers are installed
   # Check system dependencies
   ```

4. **Path Resolution Issues**:
   - Verify `tsconfig.json` path mappings
   - Check import statements in TypeScript files
   - Ensure baseUrl is correctly set

## Performance Considerations

### Optimization Settings

1. **Parallel Execution**:
   - Adjust `workers` based on system capabilities
   - Use `test.describe.configure({ mode: 'parallel' })` for test groups

2. **Timeout Configuration**:
   - Set appropriate timeouts based on application performance
   - Use test-specific timeouts for slow operations

3. **Browser Reuse**:
   - Enable `reuseExistingServer` for faster development
   - Configure browser contexts efficiently

This comprehensive configuration guide covers all aspects of the framework setup, from basic configuration to advanced customization options. The framework is designed to be flexible, maintainable, and scalable for enterprise-level test automation projects.
