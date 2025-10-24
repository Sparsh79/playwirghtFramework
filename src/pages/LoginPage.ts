import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { GlobalExceptionHandler } from '../exceptions/GlobalExceptionHandler';
import { LoginException } from '../exceptions/LoginException';

export class LoginPage extends BasePage {
  private emailInput: Locator;
  private passwordInput: Locator;
  private loginButton: Locator;
  private rememberMeCheckbox: Locator;
  private forgotPasswordLink: Locator;
  private signupLink: Locator;
  private errorMessage: Locator;
  private successMessage: Locator;

  constructor(page: Page) {
    super(page);
    
    // CSS Selectors for login page elements
    this.emailInput = page.locator('input[type="email"], input[name="email"], #email, .email-input');
    this.passwordInput = page.locator('input[type="password"], input[name="password"], #password, .password-input');
    this.loginButton = page.locator('button[type="submit"], .login-button, #login-btn, button:has-text("Login")');
    this.rememberMeCheckbox = page.locator('input[type="checkbox"][name*="remember"], .remember-me, #remember-me');
    this.forgotPasswordLink = page.locator('a[href*="forgot"], .forgot-password, a:has-text("Forgot")');
    this.signupLink = page.locator('a[href*="signup"], a[href*="register"], .signup-link, a:has-text("Sign up")');
    this.errorMessage = page.locator('.error-message, .alert-error, .error, [data-testid="error-message"]');
    this.successMessage = page.locator('.success-message, .alert-success, .success, [data-testid="success-message"]');
  }

  async navigateToLogin(): Promise<void> {
    await this.navigate('/login');
  }

  async login(email: string, password: string): Promise<void> {
    try {
      await this.emailInput.fill(email);
      await this.passwordInput.fill(password);
      await this.loginButton.click();
    } catch (error) {
      GlobalExceptionHandler.handle(new LoginException('Login failed'), 'LoginPage.login');
      throw error;
    }
  }

  async loginWithRememberMe(email: string, password: string): Promise<void> {
    try {
      await this.emailInput.fill(email);
      await this.passwordInput.fill(password);
      await this.rememberMeCheckbox.check();
      await this.loginButton.click();
    } catch (error) {
      GlobalExceptionHandler.handle(new LoginException('Login with Remember Me failed'), 'LoginPage.loginWithRememberMe');
      throw error;
    }
  }

  async clickForgotPassword(): Promise<void> {
    await this.forgotPasswordLink.click();
  }

  async clickSignup(): Promise<void> {
    await this.signupLink.click();
  }

  async getErrorMessage(): Promise<string> {
    const text = await this.errorMessage.textContent();
    return text || '';
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async clickLoginButton(): Promise<void> {
    await this.loginButton.click();
  }

  async isErrorVisible(): Promise<boolean> {
    return await this.errorMessage.isVisible();
  }

  async isLoginSuccessful(): Promise<boolean> {
    try {
      await this.page.waitForURL('**/dashboard', { timeout: 10000 });
      return this.page.url().includes('dashboard');
    } catch {
      return false;
    }
  }

  async waitForLoginPage(): Promise<void> {
    await this.loginButton.waitFor({ state: 'visible' });
  }

  async isPasswordFieldEmpty(): Promise<boolean> {
    const value = await this.passwordInput.inputValue();
    return value === '';
  }

  async isEmailFieldEmpty(): Promise<boolean> {
    const value = await this.emailInput.inputValue();
    return value === '';
  }

  async getEmailValidationAttribute(): Promise<string | null> {
    return await this.emailInput.getAttribute('aria-invalid');
  }

  async getPasswordValidationAttribute(): Promise<string | null> {
    return await this.passwordInput.getAttribute('aria-invalid');
  }
}