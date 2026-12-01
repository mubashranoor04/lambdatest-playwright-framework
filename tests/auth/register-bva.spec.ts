import { test, expect } from '../../fixtures/base.fixture';
import bvaCases from '../../test-data/bva-cases.json';
import messages from '../../test-data/messages.json';
import { generateUser, stringOfLength, type UserData } from '../../utils/data-generator';
import { urlFor } from '../../utils/url-helper';

/**
 * Boundary Value Analysis on the registration form (data-driven).
 * Limits of the form: First Name 1-32 characters, Password 6-40 characters.
 * Each case is described in test-data/bva-cases.json and becomes its own test.
 */
test.describe('Registration - Boundary Value Analysis', () => {
  for (const bva of bvaCases) {
    test(`${bva.id}: ${bva.title}`, async ({ registerPage, page }) => {
      const value = stringOfLength(bva.length);
      const overrides: Partial<UserData> =
        bva.field === 'password' ? { password: value } : { firstName: value };

      await registerPage.goto();
      await registerPage.register(generateUser(overrides));

      const errorText = messages[bva.errorKey as keyof typeof messages];
      if (bva.expectAccepted) {
        await expect(page).toHaveURL(urlFor('account/success'));
        await expect(registerPage.message(errorText)).toHaveCount(0);
      } else {
        await expect(registerPage.message(errorText)).toBeVisible();
        await expect(page).toHaveURL(urlFor('account/register'));
      }
    });
  }
});
