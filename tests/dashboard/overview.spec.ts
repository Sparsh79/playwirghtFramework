import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { DashboardPage } from '@pages/DashboardPage';
import { Header } from '@components/Header';
import { Sidebar } from '@components/Sidebar';
import { users } from '@fixtures/types';

test.describe('Dashboard Overview', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;
  let header: Header;
  let sidebar: Sidebar;

  test.beforeEach(async ({ page }: { page: Page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    header = new Header(page);
    sidebar = new Sidebar(page);
    
    // Login before each test
    await loginPage.navigateToLogin();
    await loginPage.login(users.validUser.email, users.validUser.password);
  });

  test('TC01: Verify dashboard loads successfully after login', {
    tag: ['@smoke']
  }, async () => {
    expect(await dashboardPage.isWelcomeMessageVisible()).toBeTruthy();
    expect(await dashboardPage.getCurrentUrl()).toContain('dashboard');
  });

  test('TC02: Verify user name is displayed correctly', async () => {
    const userName: string = await dashboardPage.getUserName();
    expect(userName).toBeDefined();
    expect(userName.length).toBeGreaterThan(0);
  });

  test('TC03: Verify header components are visible', async () => {
    expect(await header.logo.isVisible()).toBeTruthy();
    expect(await header.searchInput.isVisible()).toBeTruthy();
    expect(await header.profileMenu.isVisible()).toBeTruthy();
  });

  test('TC04: Verify sidebar navigation', async () => {
    const menuItems: string[] = await sidebar.getAllMenuItems();
    expect(menuItems.length).toBeGreaterThan(0);
    
    // Test navigation to a menu item
    if (menuItems.includes('Profile')) {
      await sidebar.navigateToMenuItem('Profile');
      expect(await dashboardPage.getCurrentUrl()).toContain('profile');
    }
  });

  test('TC05: Verify search functionality', async () => {
    await header.search('test query');
    // Add assertions based on your search implementation
  });

  test('TC06: Verify notification icon', async () => {
    expect(await header.notificationIcon.isVisible()).toBeTruthy();
    // Test notification count if applicable
  });
});