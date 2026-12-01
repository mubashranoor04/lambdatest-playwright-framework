import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ForgottenPasswordPage extends BasePage {
  readonly emailInput: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('#input-email');
  }
}
