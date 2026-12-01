import { type Locator, type Page } from '@playwright/test';
import { ROUTES } from '../config/env.config';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly content: Locator;

  constructor(page: Page) {
    super(page);
    this.content = page.locator('#content');
  }

  async goto(): Promise<void> {
    await this.open(ROUTES.cart);
  }

  /** A link to the product inside the cart table. */
  cartItem(name: string | RegExp): Locator {
    return this.content.getByRole('link', { name }).first();
  }
}
