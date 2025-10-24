import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { GlobalExceptionHandler } from '../exceptions/GlobalExceptionHandler';
import { ProfileException } from '../exceptions/ProfileException';

interface ProfileData {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
}

export class ProfilePage extends BasePage {
  private firstNameInput: Locator;
  private lastNameInput: Locator;
  private emailInput: Locator;
  private phoneInput: Locator;
  private saveButton: Locator;
  private cancelButton: Locator;
  private uploadPhotoButton: Locator;
  private successNotification: Locator;
  private profileForm: Locator;
  private photoPreview: Locator;

  constructor(page: Page) {
    super(page);
    
    // CSS Selectors for profile page elements
    this.firstNameInput = page.locator('input[name="firstName"], input[name="first_name"], #firstName, #first-name, .first-name-input, input[placeholder*="First"]');
    this.lastNameInput = page.locator('input[name="lastName"], input[name="last_name"], #lastName, #last-name, .last-name-input, input[placeholder*="Last"]');
    this.emailInput = page.locator('input[type="email"], input[name="email"], #email, .email-input, input[placeholder*="email"]');
    this.phoneInput = page.locator('input[type="tel"], input[name="phone"], input[name="phoneNumber"], #phone, .phone-input, input[placeholder*="phone"]');
    this.saveButton = page.locator('button[type="submit"], .save-button, .save-changes, button:has-text("Save"), #save-profile');
    this.cancelButton = page.locator('.cancel-button, button:has-text("Cancel"), .btn-cancel, #cancel-profile');
    this.uploadPhotoButton = page.locator('.upload-photo, .photo-upload, button:has-text("Upload"), .avatar-upload, input[type="file"]');
    this.successNotification = page.locator('[data-testid="success-notification"], .success-notification, .alert-success, .notification-success, .toast-success');
    this.profileForm = page.locator('form, .profile-form, .user-profile-form, #profile-form');
    this.photoPreview = page.locator('.photo-preview, .avatar-preview, .profile-image, .user-photo');
  }

  async navigateToProfile(): Promise<void> {
    try {
      await this.navigate('/profile');
    } catch (error) {
      GlobalExceptionHandler.handle(new ProfileException('Navigation to profile failed'), 'ProfilePage.navigateToProfile');
      throw error;
    }
  }

  async updateProfile(profileData: ProfileData): Promise<void> {
    if (profileData.firstName) {
      await this.firstNameInput.fill(profileData.firstName);
    }
    if (profileData.lastName) {
      await this.lastNameInput.fill(profileData.lastName);
    }
    if (profileData.phone) {
      await this.phoneInput.fill(profileData.phone);
    }
    await this.saveButton.click();
  }

  async getProfileData(): Promise<ProfileData> {
    return {
      firstName: await this.firstNameInput.inputValue(),
      lastName: await this.lastNameInput.inputValue(),
      email: await this.emailInput.inputValue(),
      phone: await this.phoneInput.inputValue()
    };
  }

  async isSuccessNotificationVisible(): Promise<boolean> {
    return await this.successNotification.isVisible();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async fillFirstName(firstName: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
  }

  async fillLastName(lastName: string): Promise<void> {
    await this.lastNameInput.fill(lastName);
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async fillPhone(phone: string): Promise<void> {
    await this.phoneInput.fill(phone);
  }

  async saveProfile(): Promise<void> {
    await this.saveButton.click();
  }

  async uploadPhoto(filePath: string): Promise<void> {
    await this.uploadPhotoButton.setInputFiles(filePath);
  }

  async isProfileFormVisible(): Promise<boolean> {
    return await this.profileForm.isVisible();
  }

  async waitForProfileLoad(): Promise<void> {
    await this.profileForm.waitFor({ state: 'visible' });
    await this.saveButton.waitFor({ state: 'visible' });
  }

  async clearAllFields(): Promise<void> {
    await this.firstNameInput.fill('');
    await this.lastNameInput.fill('');
    await this.phoneInput.fill('');
  }

  async isEmailFieldDisabled(): Promise<boolean> {
    return await this.emailInput.isDisabled();
  }

  async getSuccessNotificationText(): Promise<string | null> {
    return await this.successNotification.textContent();
  }

  async isPhotoPreviewVisible(): Promise<boolean> {
    return await this.photoPreview.isVisible();
  }

  async validateRequiredFields(): Promise<boolean> {
    const firstNameValue = await this.firstNameInput.inputValue();
    const lastNameValue = await this.lastNameInput.inputValue();
    const emailValue = await this.emailInput.inputValue();
    
    return firstNameValue.length > 0 && lastNameValue.length > 0 && emailValue.length > 0;
  }

  async getEmailValue(): Promise<string> {
    return await this.emailInput.inputValue();
  }

  async clearField(fieldName: string): Promise<void> {
    switch (fieldName) {
      case 'firstName':
        await this.firstNameInput.fill('');
        break;
      case 'lastName':
        await this.lastNameInput.fill('');
        break;
      case 'phone':
        await this.phoneInput.fill('');
        break;
    }
  }

  async isValidationErrorVisible(fieldName: string): Promise<boolean> {
    const errorLocator = this.page.locator(`[data-testid="${fieldName}-error"], .error-${fieldName}, .${fieldName}-error`);
    return await errorLocator.isVisible();
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    const currentPasswordInput = this.page.locator('input[name="currentPassword"], #current-password');
    const newPasswordInput = this.page.locator('input[name="newPassword"], #new-password');
    const confirmPasswordInput = this.page.locator('input[name="confirmPassword"], #confirm-password');
    
    await currentPasswordInput.fill(currentPassword);
    await newPasswordInput.fill(newPassword);
    await confirmPasswordInput.fill(newPassword);
    await this.saveButton.click();
  }

  async isPasswordChangeSuccessVisible(): Promise<boolean> {
    const successMessage = this.page.locator('.password-success, .password-changed-success, [data-testid="password-success"]');
    return await successMessage.isVisible();
  }

  async fillFirstNamePublic(firstName: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
  }
}