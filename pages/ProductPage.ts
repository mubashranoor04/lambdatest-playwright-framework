import { type Locator, type Page } from '@playwright/test';
import { ROUTES } from '../config/env.config';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  readonly heading: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1 }).first();
    this.addToCartButton = page.locator('button:visible', { hasText: /Add to Cart/i }).first();
  }

  async gotoIphone(): Promise<void> {
    await this.open(ROUTES.productIphone);
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }
}
