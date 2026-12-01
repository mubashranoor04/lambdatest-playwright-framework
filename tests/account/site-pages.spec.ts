import { test, expect } from '../../fixtures/base.fixture';
import { urlFor } from '../../utils/url-helper';

test.describe('General pages & account area', () => {
  test('TC_05_Home_PageLoads: home page loads with search box and My account menu', async ({
    homePage,
    page,
  }) => {
    await homePage.goto();

    await expect(page).toHaveURL(urlFor('common/home'));
    await expect(homePage.searchInput).toBeVisible();
    await expect(homePage.myAccountMenu).toBeVisible();
  });

  test('TC_09_Contact_PageLoads: Contact Us page shows the enquiry form', async ({
    contactPage,
    page,
  }) => {
    await contactPage.goto();

    await expect(page).toHaveTitle(/Contact Us/i);
    await expect(contactPage.nameInput).toBeVisible();
    await expect(contactPage.emailInput).toBeVisible();
    await expect(contactPage.enquiryInput).toBeVisible();
    await expect(contactPage.submitButton).toBeVisible();
  });

  test('TC_10_Account_EditInfoPage: logged-in user can open Edit Account Information', async ({
    loginPage,
    accountPage,
    registeredUser,
    page,
  }) => {
    await loginPage.goto();
    await loginPage.login(registeredUser.email, registeredUser.password);
    await expect(page).toHaveURL(urlFor('account/account'));

    await accountPage.editAccountLink.click();

    await expect(page).toHaveURL(urlFor('account/edit'));
    await expect(accountPage.firstNameInput).toHaveValue(registeredUser.firstName);
  });

  test('TC_20_Account_AccessWithoutLogin: My Account page redirects a guest to the login page', async ({
    accountPage,
    loginPage,
    page,
  }) => {
    await accountPage.goto();

    await expect(page).toHaveURL(urlFor('account/login'));
    await expect(loginPage.emailInput).toBeVisible();
  });
});
