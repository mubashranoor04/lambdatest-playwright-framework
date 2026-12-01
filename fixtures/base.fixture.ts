import { test as base, expect } from '@playwright/test';
import { ENV } from '../config/env.config';
import { AccountPage } from '../pages/AccountPage';
import { CartPage } from '../pages/CartPage';
import { ContactPage } from '../pages/ContactPage';
import { ForgottenPasswordPage } from '../pages/ForgottenPasswordPage';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { RegisterPage } from '../pages/RegisterPage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { generateUser, type UserData } from '../utils/data-generator';
import { urlFor } from '../utils/url-helper';

type TestFixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  registerPage: RegisterPage;
  accountPage: AccountPage;
  searchResultsPage: SearchResultsPage;
  productPage: ProductPage;
  cartPage: CartPage;
  contactPage: ContactPage;
  forgottenPasswordPage: ForgottenPasswordPage;
  /** Auto fixture: records the final URL/title of the page for the Excel report. */
  recordObservation: void;
};

type WorkerFixtures = {
  /** An account registered once per worker through the real registration form. */
  registeredUser: UserData;
};

export const test = base.extend<TestFixtures, WorkerFixtures>({
  // ---- Page objects (one fresh instance per test) ----
  homePage: async ({ page }, use) => use(new HomePage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  registerPage: async ({ page }, use) => use(new RegisterPage(page)),
  accountPage: async ({ page }, use) => use(new AccountPage(page)),
  searchResultsPage: async ({ page }, use) => use(new SearchResultsPage(page)),
  productPage: async ({ page }, use) => use(new ProductPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  contactPage: async ({ page }, use) => use(new ContactPage(page)),
  forgottenPasswordPage: async ({ page }, use) => use(new ForgottenPasswordPage(page)),

  // ---- Observation recorder (runs for every test) ----
  recordObservation: [
    async ({ page }, use, testInfo) => {
      await use();
      try {
        const title = await page.title();
        testInfo.annotations.push({
          type: 'observed',
          description: `Final URL: ${page.url()} | Page title: "${title}"`,
        });
      } catch {
        /* page already closed - nothing to record */
      }
    },
    { auto: true },
  ],

  // ---- Test user (registered once per worker, in its own browser context) ----
  registeredUser: [
    async ({ browser }, use) => {
      const context = await browser.newContext({ baseURL: ENV.baseURL });
      const page = await context.newPage();
      const user = generateUser();

      const register = new RegisterPage(page);
      await register.goto();
      await register.register(user);
      await expect(page).toHaveURL(urlFor('account/success'));

      await context.close();
      await use(user);
    },
    { scope: 'worker', timeout: 90_000 },
  ],
});

export { expect };
