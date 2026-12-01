import { type Locator, type Page } from '@playwright/test';
import { ROUTES } from '../config/env.config';
import { BasePage } from './BasePage';

export class AccountPage extends BasePage {
  readonly editAccountLink: Locator;
  readonly firstNameInput: Locator;

  constructor(page: Page) {
    super(page);
    this.editAccountLink = page
      .getByRole('link', { name: /Edit your account information/i })
      .first();
    this.firstNameInput = page.locator('#input-firstname');
  }

  async goto(): Promise<void> {
    await this.open(ROUTES.account);
  }
}
