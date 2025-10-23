import { Page, Locator } from '@playwright/test';

export class Sidebar {
  readonly page: Page;
  readonly sidebar: Locator;
  readonly menuItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sidebar = page.locator('[data-testid="sidebar"]');
    this.menuItems = page.locator('[data-testid="menu-item"]');
  }

  async navigateToMenuItem(itemName: string): Promise<void> {
    await this.page.locator(`a:has-text("${itemName}")`).click();
  }

  async isMenuItemActive(itemName: string): Promise<boolean> {
    const item = this.page.locator(`a:has-text("${itemName}")`);
    const classes = await item.getAttribute('class');
    return classes ? classes.includes('active') : false;
  }

  async getAllMenuItems(): Promise<string[]> {
    return await this.menuItems.allTextContents();
  }

  async toggleSidebar(): Promise<void> {
    const toggleButton = this.page.locator('[data-testid="sidebar-toggle"]');
    await toggleButton.click();
  }
}