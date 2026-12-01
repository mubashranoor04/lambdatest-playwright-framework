import { test, expect } from '../../fixtures/base.fixture';
import messages from '../../test-data/messages.json';
import users from '../../test-data/users.json';
import { uniqueEmail } from '../../utils/data-generator';
import { urlFor } from '../../utils/url-helper';

test.describe('Login', () => {
  test('TC_01_Login_Valid: registered user can log in with valid credentials', async ({
    loginPage,
    registeredUser,
    page,
  }) => {
    await loginPage.goto();
    await loginPage.login(registeredUser.email, registeredUser.password);

    await expect(page).toHaveURL(urlFor('account/account'));
    await expect(page).toHaveTitle(/My Account/i);
  });

  test('TC_06_Login_ForgotPasswordLink: Forgotten Password link opens the reset page', async ({
    loginPage,
    forgottenPasswordPage,
    page,
  }) => {
    await loginPage.goto();
    await loginPage.forgottenPasswordLink.click();

    await expect(page).toHaveURL(urlFor('account/forgotten'));
    await expect(forgottenPasswordPage.emailInput).toBeVisible();
  });

  test('TC_11_Login_InvalidPassword: login fails with a wrong password', async ({
    loginPage,
    registeredUser,
    page,
  }) => {
    await loginPage.goto();
    await loginPage.login(registeredUser.email, users.wrongPassword);

    await expect(loginPage.message(new RegExp(messages.loginFailed, 'i'))).toBeVisible();
    await expect(page).toHaveURL(urlFor('account/login'));
  });

  test('TC_12_Login_UnregisteredEmail: login fails with an e-mail that is not registered', async ({
    loginPage,
    page,
  }) => {
    await loginPage.goto();
    await loginPage.login(uniqueEmail('not.registered'), users.defaultPassword);

    await expect(loginPage.message(new RegExp(messages.loginFailed, 'i'))).toBeVisible();
    await expect(page).toHaveURL(urlFor('account/login'));
  });

  test('TC_13_Login_EmptyFields: login is not allowed with empty e-mail and password', async ({
    loginPage,
    page,
  }) => {
    await loginPage.goto();
    await loginPage.loginButton.click();

    await expect(page).toHaveURL(urlFor('account/login'));
    await expect(page).not.toHaveTitle(/My Account/i);
    await expect(loginPage.emailInput).toBeVisible();
  });

  test('TC_03_Logout_Success: logged-in user can log out', async ({
    loginPage,
    homePage,
    registeredUser,
    page,
  }) => {
    await loginPage.goto();
    await loginPage.login(registeredUser.email, registeredUser.password);
    await expect(page).toHaveURL(urlFor('account/account'));

    await homePage.logout();

    await expect(page).toHaveURL(urlFor('account/logout'));
    await expect(page).toHaveTitle(/Account Logout/i);
  });
});
