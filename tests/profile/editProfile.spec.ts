import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { ProfilePage } from '@pages/ProfilePage';
import { Header } from '@components/Header';
import { TestDataFactory } from '@fixtures/testDataFactory';
import { users } from '@fixtures/types';

interface TestProfileData {
  firstName: string;
  lastName: string;
  phone?: string;
  email?: string;
}

test.describe('Edit Profile Feature', () => {
  let loginPage: LoginPage;
  let profilePage: ProfilePage;
  let header: Header;

  test.beforeEach(async ({ page }: { page: Page }) => {
    loginPage = new LoginPage(page);
    profilePage = new ProfilePage(page);
    header = new Header(page);
    
    // Login before each test
    await loginPage.navigateToLogin();
    await loginPage.login(users.validUser.email, users.validUser.password);
    await profilePage.navigateToProfile();
  });

  test('TC01: Verify user can update profile information', {
    tag: ['@regression']
  }, async () => {
    const generatedUser = TestDataFactory.generateUser();
    const updatedData: TestProfileData = {
      firstName: generatedUser.firstName,
      lastName: generatedUser.lastName,
      phone: generatedUser.phone
    };

    await profilePage.updateProfile(updatedData);
    
    expect(await profilePage.isSuccessNotificationVisible()).toBeTruthy();
    
    // Verify updated data
    const profileData = await profilePage.getProfileData();
    expect(profileData.firstName).toBe(updatedData.firstName);
    expect(profileData.lastName).toBe(updatedData.lastName);
  });

  test('TC02: Verify cancel button functionality', async () => {
    const originalData = await profilePage.getProfileData();
    
    await profilePage.fillFirstNamePublic('NewName');
    await profilePage.cancel();
    
    const currentData = await profilePage.getProfileData();
    expect(currentData.firstName).toBe(originalData.firstName);
  });
});