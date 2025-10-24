import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { GlobalExceptionHandler } from '../exceptions/GlobalExceptionHandler';
import { DashboardException } from '../exceptions/DashboardException';

export class DashboardPage extends BasePage {
  private welcomeMessage: Locator;
  private userAvatar: Locator;
  private notificationBell: Locator;
  private sidebarMenu: Locator;
  private navigationLinks: Locator;

  constructor(page: Page) {
    super(page);
    
    // CSS Selectors for dashboard page elements
    this.welcomeMessage = page.locator('[data-testid="welcome-message"], .welcome-message, .dashboard-welcome, h1:has-text("Welcome")');
    this.userAvatar = page.locator('[data-testid="user-avatar"], .user-avatar, .profile-avatar, .avatar, img[alt*="avatar"], img[alt*="profile"]');
    this.notificationBell = page.locator('[data-testid="notifications"], .notification-bell, .notifications-button, button[aria-label*="notification"], .fa-bell, .notification-icon');
    this.sidebarMenu = page.locator('[data-testid="sidebar-menu"], .sidebar-menu, .side-nav, .navigation-menu, nav.sidebar, .main-nav');
    this.navigationLinks = page.locator('.sidebar a, .nav-link, .menu-item, [data-testid="nav-link"]');
  }

  async navigateToDashboard(): Promise<void> {
    try {
      await this.navigate('/dashboard');
    } catch (error) {
      GlobalExceptionHandler.handle(new DashboardException('Navigation to dashboard failed'), 'DashboardPage.navigateToDashboard');
      throw error;
    }
  }

  async getWelcomeMessage(): Promise<string | null> {
    try {
      return await this.welcomeMessage.textContent();
    } catch (error) {
      GlobalExceptionHandler.handle(new DashboardException('Fetching welcome message failed'), 'DashboardPage.getWelcomeMessage');
      throw error;
    }
  }

  async isWelcomeMessageVisible(): Promise<boolean> {
    try {
      return await this.welcomeMessage.isVisible();
    } catch (error) {
      GlobalExceptionHandler.handle(new DashboardException('Checking welcome message visibility failed'), 'DashboardPage.isWelcomeMessageVisible');
      throw error;
    }
  }

  async getUserName(): Promise<string> {
    const title = await this.userAvatar.getAttribute('title');
    return title || 'User';
  }

  async clickNotifications(): Promise<void> {
    await this.notificationBell.click();
  }

  async navigateToSection(sectionName: string): Promise<void> {
    // Use CSS selector to find navigation links by text content
    const navigationLink = this.page.locator(`a:has-text("${sectionName}"), .nav-link:has-text("${sectionName}"), .menu-item:has-text("${sectionName}")`);
    await navigationLink.click();
  }

  async isSidebarVisible(): Promise<boolean> {
    return await this.sidebarMenu.isVisible();
  }

  async getAvailableSections(): Promise<string[]> {
    const sections: string[] = [];
    const links = await this.navigationLinks.all();
    
    for (const link of links) {
      const text = await link.textContent();
      if (text && text.trim()) {
        sections.push(text.trim());
      }
    }
    
    return sections;
  }

  async waitForDashboardLoad(): Promise<void> {
    await this.welcomeMessage.waitFor({ state: 'visible' });
    await this.sidebarMenu.waitFor({ state: 'visible' });
  }

  async isNotificationBellVisible(): Promise<boolean> {
    return await this.notificationBell.isVisible();
  }

  async isStatsCardsVisible(): Promise<boolean> {
    const statsCards = this.page.locator('.stats-card, .dashboard-stats, .metric-card, .stat-widget');
    return await statsCards.first().isVisible();
  }

  async isChartsVisible(): Promise<boolean> {
    const charts = this.page.locator('.chart, .dashboard-chart, canvas, svg');
    return await charts.first().isVisible();
  }

  async isActivitiesSectionVisible(): Promise<boolean> {
    const activitiesSection = this.page.locator('.activities, .recent-activities, .activity-feed');
    return await activitiesSection.isVisible();
  }

  async getActivitiesCount(): Promise<number> {
    const activities = this.page.locator('.activity-item, .activity, .recent-activity-item');
    return await activities.count();
  }

  async clickQuickAction(actionName: string): Promise<void> {
    const quickAction = this.page.locator(`.quick-action:has-text("${actionName}"), .quick-actions button:has-text("${actionName}")`);
    await quickAction.click();
  }

  async isNewProjectModalVisible(): Promise<boolean> {
    const modal = this.page.locator('.modal, .new-project-modal, [data-testid="new-project-modal"]');
    return await modal.isVisible();
  }
}