import { type Locator, type Page } from '@playwright/test';
import { ROUTES } from '../config/env.config';
import { BasePage } from './BasePage';

export class ContactPage extends BasePage {
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly enquiryInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.nameInput = page.locator('#input-name');
    this.emailInput = page.locator('#input-email');
    this.enquiryInput = page.locator('#input-enquiry');
    this.submitButton = page.locator('input[value="Submit"]');
  }

  async goto(): Promise<void> {
    await this.open(ROUTES.contact);
  }
}
