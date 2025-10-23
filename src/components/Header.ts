import { Page, Locator } from '@playwright/test';

export class Header {
  readonly page: Page;
  readonly logo: Locator;
  readonly searchInput: Locator;
  readonly profileMenu: Locator;
  readonly profileDropdown: Locator;
  readonly logoutButton: Locator;
  readonly settingsLink: Locator;
  readonly notificationIcon: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logo = page.locator('[data-testid="app-logo"]');
    this.searchInput = page.locator('input[placeholder="Search..."]');
    this.profileMenu = page.locator('[data-testid="profile-menu"]');
    this.profileDropdown = page.locator('[data-testid="profile-dropdown"]');
    this.logoutButton = page.locator('button:has-text("Logout")');
    this.settingsLink = page.locator('a:has-text("Settings")');
    this.notificationIcon = page.locator('[data-testid="notification-icon"]');
  }

  async clickLogo(): Promise<void> {
    await this.logo.click();
  }

  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
    await this.searchInput.press('Enter');
  }

  async openProfileMenu(): Promise<void> {
    await this.profileMenu.click();
    await this.profileDropdown.waitFor({ state: 'visible' });
  }

  async logout(): Promise<void> {
    await this.openProfileMenu();
    await this.logoutButton.click();
  }

  async goToSettings(): Promise<void> {
    await this.openProfileMenu();
    await this.settingsLink.click();
  }

  async getNotificationCount(): Promise<string | null> {
    const badge = this.notificationIcon.locator('.badge');
    return await badge.textContent();
  }
}