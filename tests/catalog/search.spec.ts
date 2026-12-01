import { test, expect } from '../../fixtures/base.fixture';
import messages from '../../test-data/messages.json';
import products from '../../test-data/products.json';
import { urlFor } from '../../utils/url-helper';

test.describe('Search', () => {
  test('TC_04_Search_ValidProduct: searching for an existing product lists it', async ({
    homePage,
    searchResultsPage,
    page,
  }) => {
    await homePage.goto();
    await homePage.search(products.searchTermValid);

    await expect(page).toHaveURL(urlFor('product/search'));
    await expect(searchResultsPage.productTitle(new RegExp(products.productName, 'i'))).toBeVisible();
  });

  test('TC_19_Search_NoResults: searching for a non-existing product shows the empty message', async ({
    searchResultsPage,
    page,
  }) => {
    await searchResultsPage.goto(products.searchTermNoResult);

    await expect(page).toHaveURL(urlFor('product/search'));
    await expect(searchResultsPage.message(messages.noSearchResults)).toBeVisible();
  });
});
