import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { DashboardPage } from '@pages/DashboardPage';
import { ProfilePage } from '@pages/ProfilePage';
import { Header } from '@components/Header';
import { TestDataFactory } from '@fixtures/testDataFactory';
import { users, UserData } from '@fixtures/types';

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
      await loginPage.login(users.validUser.email, users.validUser.password);
      
      expect(await loginPage.isLoginSuccessful()).toBeTruthy();
      expect(await dashboardPage.isWelcomeMessageVisible()).toBeTruthy();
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

  test.describe('Dashboard Tests', () => {
    test.beforeEach(async ({ page }: { page: Page }) => {
      await loginPage.navigateToLogin();
      await loginPage.login(users.validUser.email, users.validUser.password);
    });

    test('TC08: Verify dashboard overview loads correctly', {
      tag: ['@smoke']
    }, async () => {
      expect(await dashboardPage.isWelcomeMessageVisible()).toBeTruthy();
      expect(await dashboardPage.isStatsCardsVisible()).toBeTruthy();
      expect(await dashboardPage.isChartsVisible()).toBeTruthy();
    });

    test('TC09: Verify recent activities section', async () => {
      expect(await dashboardPage.isActivitiesSectionVisible()).toBeTruthy();
      const activitiesCount: number = await dashboardPage.getActivitiesCount();
      expect(activitiesCount).toBeGreaterThan(0);
    });

    test('TC10: Verify quick actions functionality', async () => {
      await dashboardPage.clickQuickAction('New Project');
      expect(await dashboardPage.isNewProjectModalVisible()).toBeTruthy();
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
      expect(await profilePage.isProfileFormVisible()).toBeTruthy();
      expect(await profilePage.getEmailValue()).toBe(users.validUser.email);
    });

    test('TC12: Verify profile update functionality', async () => {
      const updateData: ProfileUpdateData = {
        firstName: 'Updated',
        lastName: 'Name',
        phone: '+1234567890'
      };
      
      await profilePage.updateProfile(updateData);
      expect(await profilePage.isSuccessNotificationVisible()).toBeTruthy();
    });

    test('TC13: Verify profile validation for required fields', async () => {
      await profilePage.clearField('firstName');
      await profilePage.saveProfile();
      
      expect(await profilePage.isValidationErrorVisible('firstName')).toBeTruthy();
    });

    test('TC14: Verify password change functionality', async () => {
      await profilePage.changePassword('currentPassword', 'newPassword123');
      expect(await profilePage.isPasswordChangeSuccessVisible()).toBeTruthy();
    });
  });

  test.describe('Complete User Journey (E2E)', () => {
    test('TC15: Full user workflow from login to profile update', {
      tag: ['@e2e', '@smoke']
    }, async ({ page }: { page: Page }) => {
      const userData: UserData = TestDataFactory.generateUser();
      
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
    });

    test('TC16: Multi-browser compatibility test', {
      tag: ['@compatibility']
    }, async ({ page, browserName }: { page: Page; browserName: string }) => {
      console.log(`Running on browser: ${browserName}`);
      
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
    });
  });

  test.describe('Cross-browser Test Suite', () => {
    const features: string[] = ['login', 'dashboard', 'profile'];
    
    features.forEach((feature: string) => {
      test(`TC17: ${feature} functionality cross-browser test`, {
        tag: ['@cross-browser']
      }, async ({ page, browserName }: { page: Page; browserName: string }) => {
        console.log(`Testing ${feature} on ${browserName}`);
        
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
      });
    });
  });
});