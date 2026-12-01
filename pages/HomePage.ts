import { type Locator, type Page } from '@playwright/test';
import { ROUTES } from '../config/env.config';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly searchInput: Locator;
  readonly myAccountMenu: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.locator('input[name="search"]:visible').first();
    this.myAccountMenu = page.getByRole('link', { name: /My account/i }).first();
    this.logoutLink = page.locator('a[href*="account/logout"]:visible').first();
  }

  async goto(): Promise<void> {
    await this.open(ROUTES.home);
  }

  /** Types a term in the header search box and submits it with Enter. */
  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
  }

  /** Hovers the "My account" menu and clicks Logout. */
  async logout(): Promise<void> {
    await this.myAccountMenu.hover();
    await this.logoutLink.click();
  }
}
