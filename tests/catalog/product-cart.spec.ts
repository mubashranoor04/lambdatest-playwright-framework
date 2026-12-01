import { test, expect } from '../../fixtures/base.fixture';
import products from '../../test-data/products.json';
import { urlFor } from '../../utils/url-helper';

test.describe('Product & Cart', () => {
  test('TC_08_Product_DetailsPage: product details page shows the product and Add to Cart', async ({
    productPage,
    page,
  }) => {
    await productPage.gotoIphone();

    await expect(page).toHaveURL(urlFor('product/product'));
    await expect(productPage.heading).toContainText(products.productName);
    await expect(productPage.addToCartButton).toBeVisible();
  });

  test('TC_07_Cart_AddProduct: a product added to the cart appears on the cart page', async ({
    productPage,
    cartPage,
    page,
  }) => {
    await productPage.gotoIphone();
    await productPage.addToCart();

    await cartPage.goto();
    await expect(page).toHaveURL(urlFor('checkout/cart'));
    await expect(cartPage.cartItem(new RegExp(products.productName, 'i'))).toBeVisible();
  });
});
