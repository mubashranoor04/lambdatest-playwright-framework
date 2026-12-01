import { type Locator, type Page } from '@playwright/test';

/** Behaviour shared by every page object. Contains no test assertions. */
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  /** Opens a path relative to baseURL. */
  async open(path: string): Promise<void> {
    await this.page.goto(path);
  }

  /** First element on the page that shows the given text (validation / alert messages). */
  message(text: string | RegExp): Locator {
    return this.page.getByText(text).first();
  }
}
