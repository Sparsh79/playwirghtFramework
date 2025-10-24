import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { DashboardPage } from '@pages/DashboardPage';
import { TestDataFactory } from '@fixtures/testDataFactory';
import { users } from '@fixtures/types';
import { GlobalExceptionHandler } from '../../src/exceptions/GlobalExceptionHandler';

test.describe('Login Feature', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }: { page: Page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await loginPage.navigateToLogin();
  });

  test('TC01: Verify successful login with valid credentials', {
    tag: ['@smoke', '@critical']
  }, async ({ page }) => {
    try {
      await loginPage.login(users.validUser.email, users.validUser.password);
      
      expect(await loginPage.isLoginSuccessful()).toBeTruthy();
      expect(await dashboardPage.isWelcomeMessageVisible()).toBeTruthy();
    } catch (error) {
      GlobalExceptionHandler.handle(error, 'TC01: Verify successful login');
      throw error;
    }
  });

  test('TC02: Verify login fails with invalid credentials', {
    tag: ['@regression']
  }, async () => {
    await loginPage.login('invalid@email.com', 'wrongpassword');
    
    expect(await loginPage.isErrorVisible()).toBeTruthy();
    const errorMsg: string = await loginPage.getErrorMessage();
    expect(errorMsg).toContain('Invalid credentials');
  });

  test('TC03: Verify validation for empty email field', async () => {
    await loginPage.fillPassword('password123');
    await loginPage.clickLoginButton();
    
    const emailValidation: string | null = await loginPage.getEmailValidationAttribute();
    expect(emailValidation).toBe('true');
  });

  test('TC04: Verify validation for empty password field', async () => {
    await loginPage.fillEmail('test@example.com');
    await loginPage.clickLoginButton();
    
    const passwordValidation: string | null = await loginPage.getPasswordValidationAttribute();
    expect(passwordValidation).toBe('true');
  });

  test('TC05: Verify remember me functionality', async () => {
    await loginPage.loginWithRememberMe(
      users.validUser.email, 
      users.validUser.password
    );
    
    expect(await loginPage.isLoginSuccessful()).toBeTruthy();
    // Additional verification for remember me cookie can be added
  });

  test('TC06: Verify forgot password link navigation', async () => {
    await loginPage.clickForgotPassword();
    
    expect(await loginPage.getCurrentUrl()).toContain('forgot-password');
  });

  test('TC07: Verify signup link navigation', async () => {
    await loginPage.clickSignup();
    
    expect(await loginPage.getCurrentUrl()).toContain('signup');
  });
});