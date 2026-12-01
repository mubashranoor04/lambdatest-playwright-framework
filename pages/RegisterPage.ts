import { type Locator, type Page } from '@playwright/test';
import { ROUTES } from '../config/env.config';
import { type UserData } from '../utils/data-generator';
import { BasePage } from './BasePage';

/**
 * Registration form of the live site: First Name, Last Name, E-Mail, Password,
 * Newsletter switch, Privacy Policy checkbox and a "Continue" button.
 * (The form has no Telephone and no Password Confirm field.)
 */
export class RegisterPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly privacyPolicyCheckbox: Locator;
  readonly continueButton: Locator;
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByPlaceholder('First Name', { exact: true });
    this.lastNameInput = page.getByPlaceholder('Last Name', { exact: true });
    this.emailInput = page.getByPlaceholder('E-Mail', { exact: true });
    this.passwordInput = page.getByPlaceholder('Password', { exact: true });
    // Two checkboxes exist: "Subscribe" (newsletter) first, Privacy Policy last.
    this.privacyPolicyCheckbox = page.getByRole('checkbox').last();
    this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
    this.heading = page.getByRole('heading', { name: 'Register Account' });
  }

  async goto(): Promise<void> {
    await this.open(ROUTES.register);
  }

  /** Fills every text field. */
  async fillForm(user: UserData): Promise<void> {
    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.emailInput.fill(user.email);
    await this.passwordInput.fill(user.password);
  }

  async acceptPrivacyPolicy(): Promise<void> {
    // The theme styles the checkbox, so it is ticked with force.
    await this.privacyPolicyCheckbox.check({ force: true });
  }

  async submit(): Promise<void> {
    await this.continueButton.click();
  }

  /** Fill, accept the privacy policy and submit - the "happy path" registration. */
  async register(user: UserData): Promise<void> {
    await this.fillForm(user);
    await this.acceptPrivacyPolicy();
    await this.submit();
  }
}
