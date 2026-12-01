import { test, expect } from '../../fixtures/base.fixture';
import messages from '../../test-data/messages.json';
import users from '../../test-data/users.json';
import { generateUser } from '../../utils/data-generator';
import { urlFor } from '../../utils/url-helper';

test.describe('Registration', () => {
  test('TC_02_Register_ValidUser: a new user can register with valid data', async ({
    registerPage,
    page,
  }) => {
    await registerPage.goto();
    await registerPage.register(generateUser());

    await expect(page).toHaveURL(urlFor('account/success'));
    await expect(registerPage.message(messages.accountCreated)).toBeVisible();
  });

  test('TC_14_Register_EmptyForm: empty registration form shows required-field errors', async ({
    registerPage,
    page,
  }) => {
    await registerPage.goto();
    await registerPage.submit();

    await expect(page).toHaveURL(urlFor('account/register'));
    await expect(registerPage.message(messages.firstNameLength)).toBeVisible();
    await expect(registerPage.message(messages.lastNameLength)).toBeVisible();
    await expect(registerPage.message(messages.emailInvalid)).toBeVisible();
    await expect(registerPage.message(messages.passwordLength)).toBeVisible();
  });

  test('TC_15_Register_NoPrivacyPolicy: registration is blocked when the privacy policy is not accepted', async ({
    registerPage,
    page,
  }) => {
    await registerPage.goto();
    await registerPage.fillForm(generateUser());
    await registerPage.submit();

    await expect(registerPage.message(new RegExp(messages.privacyPolicy, 'i'))).toBeVisible();
    await expect(page).toHaveURL(urlFor('account/register'));
  });

  test('TC_16_Register_EmptyLastName: registration is blocked when the Last Name is empty', async ({
    registerPage,
    page,
  }) => {
    await registerPage.goto();
    await registerPage.register(generateUser({ lastName: '' }));

    await expect(registerPage.message(messages.lastNameLength)).toBeVisible();
    await expect(page).toHaveURL(urlFor('account/register'));
  });

  test('TC_17_Register_DuplicateEmail: registration is blocked for an already registered e-mail', async ({
    registerPage,
    registeredUser,
    page,
  }) => {
    await registerPage.goto();
    await registerPage.register(generateUser({ email: registeredUser.email }));

    await expect(
      registerPage.message(new RegExp(messages.emailAlreadyRegistered, 'i')),
    ).toBeVisible();
    await expect(page).toHaveURL(urlFor('account/register'));
  });

  test('TC_18_Register_InvalidEmailFormat: registration is blocked for an invalid e-mail format', async ({
    registerPage,
    page,
  }) => {
    await registerPage.goto();
    await registerPage.register(generateUser({ email: users.invalidEmailFormat }));

    await expect(page).toHaveURL(urlFor('account/register'));
    await expect(page).not.toHaveURL(urlFor('account/success'));
    await expect(registerPage.heading).toBeVisible();
  });
});
