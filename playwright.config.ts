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
  
  // Number of parallel workers - adjusted for single browser approach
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
    // Base URL - localhost setup
    baseURL: 'http://localhost:3000',
    
    // Browser options
    headless: process.env.HEADLESS === 'true',
    
    // Screenshot on failure
    screenshot: 'only-on-failure',
    
    // Video on failure
    video: 'retain-on-failure',
    
    // Trace on retry
    trace: 'on-first-retry',
    
    // Action timeout
    actionTimeout: 15000,
    
    // Navigation timeout
    navigationTimeout: 30000,
    
    // Viewport size
    viewport: { width: 1920, height: 1080 },
    
    // Ignore HTTPS errors
    ignoreHTTPSErrors: true,
    
    // Locale
    locale: 'en-US',
    
    // Timezone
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