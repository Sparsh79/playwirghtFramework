import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { DashboardPage } from '@pages/DashboardPage';
import { ProfilePage } from '@pages/ProfilePage';
import { Header } from '@components/Header';
import { TestDataFactory } from '@fixtures/testDataFactory';
import { users, UserData } from '@fixtures/types';
import { GlobalExceptionHandler } from '../src/exceptions/GlobalExceptionHandler';

interface ProfileUpdateData {
  firstName?: string;
  lastName?: string;
  phone?: string;
}

test.describe('Complete Test Suite - All Features', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;
  let profilePage: ProfilePage;
  let header: Header;

  test.beforeEach(async ({ page }: { page: Page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    profilePage = new ProfilePage(page);
    header = new Header(page);
  });

  test.describe('Authentication Tests', () => {
    test.beforeEach(async ({ page }: { page: Page }) => {
      await loginPage.navigateToLogin();
    });

    test('TC01: Verify successful login with valid credentials', {
      tag: ['@smoke', '@critical']
    }, async () => {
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
      try {
        await loginPage.login('invalid@email.com', 'wrongpassword');
        expect(await loginPage.isErrorVisible()).toBeTruthy();
        const errorMsg: string = await loginPage.getErrorMessage();
        expect(errorMsg).toContain('Invalid credentials');
      } catch (error) {
        GlobalExceptionHandler.handle(error, 'TC02: Verify login fails');
        throw error;
      }
    });

    test('TC03: Verify validation for empty email field', async () => {
      try {
        await loginPage.fillPassword('password123');
        await loginPage.clickLoginButton();
        const emailValidation: string | null = await loginPage.getEmailValidationAttribute();
        expect(emailValidation).toBe('true');
      } catch (error) {
        GlobalExceptionHandler.handle(error, 'TC03: Empty email field');
        throw error;
      }
    });

    test('TC04: Verify validation for empty password field', async () => {
      try {
        await loginPage.fillEmail('test@example.com');
        await loginPage.clickLoginButton();
        const passwordValidation: string | null = await loginPage.getPasswordValidationAttribute();
        expect(passwordValidation).toBe('true');
      } catch (error) {
        GlobalExceptionHandler.handle(error, 'TC04: Empty password field');
        throw error;
      }
    });

    test('TC05: Verify remember me functionality', async () => {
      try {
        await loginPage.loginWithRememberMe(
          users.validUser.email, 
          users.validUser.password
        );
        expect(await loginPage.isLoginSuccessful()).toBeTruthy();
      } catch (error) {
        GlobalExceptionHandler.handle(error, 'TC05: Remember me functionality');
        throw error;
      }
    });

    test('TC06: Verify forgot password link navigation', async () => {
      try {
        await loginPage.clickForgotPassword();
        expect(await loginPage.getCurrentUrl()).toContain('forgot-password');
      } catch (error) {
        GlobalExceptionHandler.handle(error, 'TC06: Forgot password link');
        throw error;
      }
    });

    test('TC07: Verify signup link navigation', async () => {
      try {
        await loginPage.clickSignup();
        expect(await loginPage.getCurrentUrl()).toContain('signup');
      } catch (error) {
        GlobalExceptionHandler.handle(error, 'TC07: Signup link');
        throw error;
      }
    });
  });

  test.describe('Dashboard Tests', () => {
    test.beforeEach(async ({ page }: { page: Page }) => {
      await loginPage.navigateToLogin();
      await loginPage.login(users.validUser.email, users.validUser.password);
    });

    test('TC08: Verify dashboard overview loads correctly', {
      tag: ['@smoke']
    }, async () => {
      try {
        expect(await dashboardPage.isWelcomeMessageVisible()).toBeTruthy();
        expect(await dashboardPage.isStatsCardsVisible()).toBeTruthy();
        expect(await dashboardPage.isChartsVisible()).toBeTruthy();
      } catch (error) {
        GlobalExceptionHandler.handle(error, 'TC08: Dashboard overview');
        throw error;
      }
    });

    test('TC09: Verify recent activities section', async () => {
      try {
        expect(await dashboardPage.isActivitiesSectionVisible()).toBeTruthy();
        const activitiesCount: number = await dashboardPage.getActivitiesCount();
        expect(activitiesCount).toBeGreaterThan(0);
      } catch (error) {
        GlobalExceptionHandler.handle(error, 'TC09: Recent activities section');
        throw error;
      }
    });

    test('TC10: Verify quick actions functionality', async () => {
      try {
        await dashboardPage.clickQuickAction('New Project');
        expect(await dashboardPage.isNewProjectModalVisible()).toBeTruthy();
      } catch (error) {
        GlobalExceptionHandler.handle(error, 'TC10: Quick actions functionality');
        throw error;
      }
    });
  });

  test.describe('Profile Management Tests', () => {
    test.beforeEach(async ({ page }: { page: Page }) => {
      await loginPage.navigateToLogin();
      await loginPage.login(users.validUser.email, users.validUser.password);
      await header.openProfileMenu();
      await page.getByRole('link', { name: 'Profile' }).click();
    });

    test('TC11: Verify profile page loads with user data', {
      tag: ['@smoke']
    }, async () => {
      try {
        expect(await profilePage.isProfileFormVisible()).toBeTruthy();
        expect(await profilePage.getEmailValue()).toBe(users.validUser.email);
      } catch (error) {
        GlobalExceptionHandler.handle(error, 'TC11: Profile page loads with user data');
        throw error;
      }
    });

    test('TC12: Verify profile update functionality', async () => {
      const updateData: ProfileUpdateData = {
        firstName: 'Updated',
        lastName: 'Name',
        phone: '+1234567890'
      };
      
      try {
        await profilePage.updateProfile(updateData);
        expect(await profilePage.isSuccessNotificationVisible()).toBeTruthy();
      } catch (error) {
        GlobalExceptionHandler.handle(error, 'TC12: Profile update functionality');
        throw error;
      }
    });

    test('TC13: Verify profile validation for required fields', async () => {
      try {
        await profilePage.clearField('firstName');
        await profilePage.saveProfile();
        expect(await profilePage.isValidationErrorVisible('firstName')).toBeTruthy();
      } catch (error) {
        GlobalExceptionHandler.handle(error, 'TC13: Profile validation for required fields');
        throw error;
      }
    });

    test('TC14: Verify password change functionality', async () => {
      try {
        await profilePage.changePassword('currentPassword', 'newPassword123');
        expect(await profilePage.isPasswordChangeSuccessVisible()).toBeTruthy();
      } catch (error) {
        GlobalExceptionHandler.handle(error, 'TC14: Password change functionality');
        throw error;
      }
    });
  });

  test.describe('Complete User Journey (E2E)', () => {
    test('TC15: Full user workflow from login to profile update', {
      tag: ['@e2e', '@smoke']
    }, async ({ page }: { page: Page }) => {
      const userData: UserData = TestDataFactory.generateUser();
      
      try {
        // Step 1: Login
        await loginPage.navigateToLogin();
        await loginPage.login(users.validUser.email, users.validUser.password);
        expect(await loginPage.isLoginSuccessful()).toBeTruthy();
        
        // Step 2: Verify dashboard
        expect(await dashboardPage.isWelcomeMessageVisible()).toBeTruthy();
        
        // Step 3: Navigate to profile
        await header.openProfileMenu();
        await page.getByRole('link', { name: 'Profile' }).click();
        
        // Step 4: Update profile
        const profileUpdateData: ProfileUpdateData = {
          firstName: 'E2E',
          lastName: 'Test'
        };
        await profilePage.updateProfile(profileUpdateData);
        expect(await profilePage.isSuccessNotificationVisible()).toBeTruthy();
        
        // Step 5: Navigate back to dashboard
        await page.getByRole('link', { name: 'Dashboard' }).click();
        expect(await dashboardPage.isWelcomeMessageVisible()).toBeTruthy();
        
        // Step 6: Logout
        await header.logout();
        expect(await loginPage.getCurrentUrl()).toContain('login');
      } catch (error) {
        GlobalExceptionHandler.handle(error, 'TC15: Complete user journey');
        throw error;
      }
    });

    test('TC16: Multi-browser compatibility test', {
      tag: ['@compatibility']
    }, async ({ page, browserName }: { page: Page; browserName: string }) => {
      console.log(`Running on browser: ${browserName}`);
      
      try {
        await loginPage.navigateToLogin();
        await loginPage.login(users.validUser.email, users.validUser.password);
        
        // Verify core functionality works across browsers
        expect(await loginPage.isLoginSuccessful()).toBeTruthy();
        expect(await dashboardPage.isWelcomeMessageVisible()).toBeTruthy();
        
        // Browser-specific checks can be added here
        if (browserName === 'webkit') {
          // Safari-specific tests
          console.log('Performing Safari-specific checks');
        } else if (browserName === 'firefox') {
          // Firefox-specific tests
          console.log('Performing Firefox-specific checks');
        } else if (browserName === 'chromium') {
          // Chrome-specific tests
          console.log('Performing Chrome-specific checks');
        }
      } catch (error) {
        GlobalExceptionHandler.handle(error, 'TC16: Multi-browser compatibility test');
        throw error;
      }
    });
  });

  test.describe('Cross-browser Test Suite', () => {
    const features: string[] = ['login', 'dashboard', 'profile'];
    
    features.forEach((feature: string) => {
      test(`TC17: ${feature} functionality cross-browser test`, {
        tag: ['@cross-browser']
      }, async ({ page, browserName }: { page: Page; browserName: string }) => {
        console.log(`Testing ${feature} on ${browserName}`);
        
        try {
          await loginPage.navigateToLogin();
          await loginPage.login(users.validUser.email, users.validUser.password);
          
          switch(feature) {
            case 'login':
              expect(await loginPage.isLoginSuccessful()).toBeTruthy();
              break;
            case 'dashboard':
              expect(await dashboardPage.isWelcomeMessageVisible()).toBeTruthy();
              break;
            case 'profile':
              await header.openProfileMenu();
              await page.getByRole('link', { name: 'Profile' }).click();
              expect(await profilePage.isProfileFormVisible()).toBeTruthy();
              break;
          }
        } catch (error) {
          GlobalExceptionHandler.handle(error, `TC17: ${feature} functionality cross-browser test`);
          throw error;
        }
      });
    });
  });
});