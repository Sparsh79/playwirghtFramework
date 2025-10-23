import { Page, Locator } from '@playwright/test';

export type NotificationType = 'success' | 'error' | 'warning' | 'info' | 'default';

export class Notification {
  readonly page: Page;
  readonly notification: Locator;
  readonly notificationTitle: Locator;
  readonly notificationMessage: Locator;
  readonly closeButton: Locator;
  readonly actionButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.notification = page.locator('[data-testid="notification"]');
    this.notificationTitle = page.locator('[data-testid="notification-title"]');
    this.notificationMessage = page.locator('[data-testid="notification-message"]');
    this.closeButton = page.locator('[data-testid="notification-close"]');
    this.actionButton = page.locator('[data-testid="notification-action"]');
  }

  async waitForNotification(): Promise<void> {
    await this.notification.waitFor({ state: 'visible' });
  }

  async getNotificationTitle(): Promise<string | null> {
    return await this.notificationTitle.textContent();
  }

  async getNotificationMessage(): Promise<string | null> {
    return await this.notificationMessage.textContent();
  }

  async close(): Promise<void> {
    await this.closeButton.click();
    await this.notification.waitFor({ state: 'hidden' });
  }

  async clickAction(): Promise<void> {
    await this.actionButton.click();
  }

  async isNotificationVisible(): Promise<boolean> {
    return await this.notification.isVisible();
  }

  async getNotificationType(): Promise<NotificationType> {
    const classes = await this.notification.getAttribute('class');
    if (!classes) return 'default';
    
    if (classes.includes('success')) return 'success';
    if (classes.includes('error')) return 'error';
    if (classes.includes('warning')) return 'warning';
    if (classes.includes('info')) return 'info';
    return 'default';
  }
}