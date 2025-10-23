import { Page, Locator } from '@playwright/test';

export class Modal {
  readonly page: Page;
  readonly modal: Locator;
  readonly modalTitle: Locator;
  readonly modalContent: Locator;
  readonly closeButton: Locator;
  readonly confirmButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.modal = page.locator('[data-testid="modal"]');
    this.modalTitle = page.locator('[data-testid="modal-title"]');
    this.modalContent = page.locator('[data-testid="modal-content"]');
    this.closeButton = page.locator('[data-testid="modal-close"]');
    this.confirmButton = page.locator('button:has-text("Confirm")');
    this.cancelButton = page.locator('button:has-text("Cancel")');
  }

  async waitForModal(): Promise<void> {
    await this.modal.waitFor({ state: 'visible' });
  }

  async getModalTitle(): Promise<string | null> {
    return await this.modalTitle.textContent();
  }

  async getModalContent(): Promise<string | null> {
    return await this.modalContent.textContent();
  }

  async close(): Promise<void> {
    await this.closeButton.click();
    await this.modal.waitFor({ state: 'hidden' });
  }

  async confirm(): Promise<void> {
    await this.confirmButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async isModalVisible(): Promise<boolean> {
    return await this.modal.isVisible();
  }
}