import { type Locator, type Page } from '@playwright/test';
import { ROUTES } from '../config/env.config';
import { BasePage } from './BasePage';

export class SearchResultsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async goto(term: string): Promise<void> {
    await this.open(ROUTES.search(term));
  }

  /** First product link on the results page whose name matches `name`. */
  productTitle(name: string | RegExp): Locator {
    return this.page.getByRole('link', { name }).first();
  }
}
