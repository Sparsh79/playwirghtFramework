import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { DashboardPage } from '@pages/DashboardPage';
import { ProfilePage } from '@pages/ProfilePage';
import { Header } from '@components/Header';
import { TestDataFactory } from '@fixtures/testDataFactory';
import { UserData } from '@fixtures/types';

interface ProfileUpdateData {
  firstName: string;
  lastName: string;
}

test.describe('Complete User Journey', () => {
  test('TC01: User signup to profile update journey', {
    tag: ['@e2e', '@smoke']
  }, async ({ page }: { page: Page }) => {
    const loginPage: LoginPage = new LoginPage(page);
    const dashboardPage: DashboardPage = new DashboardPage(page);
    const profilePage: ProfilePage = new ProfilePage(page);
    const header: Header = new Header(page);
    
    const userData: UserData = TestDataFactory.generateUser();
    
    // Step 1: Navigate to signup (assuming signup flow exists)
    await page.goto('/signup');
    // ... signup steps
    
    // Step 2: Login
    await loginPage.navigateToLogin();
    await loginPage.login(userData.email, userData.password);
    expect(await loginPage.isLoginSuccessful()).toBeTruthy();
    
    // Step 3: Verify dashboard
    expect(await dashboardPage.isWelcomeMessageVisible()).toBeTruthy();
    
    // Step 4: Navigate to profile
    await header.openProfileMenu();
    await page.getByRole('link', { name: 'Profile' }).click();
    
    // Step 5: Update profile
    const profileUpdateData: ProfileUpdateData = {
      firstName: 'Updated',
      lastName: 'Name'
    };
    await profilePage.updateProfile(profileUpdateData);
    expect(await profilePage.isSuccessNotificationVisible()).toBeTruthy();
    
    // Step 6: Logout
    await header.logout();
    expect(await loginPage.getCurrentUrl()).toContain('login');
  });
});