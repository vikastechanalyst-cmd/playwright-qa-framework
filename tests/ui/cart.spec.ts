import { test, expect } from '../../fixtures/pages.fixture';
import { products } from '../../test-data/products';

test.describe('Cart', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('added items appear in the cart', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.addToCart(products.boltTShirt);
    await inventoryPage.openCart();

    await expect(cartPage.itemNames).toHaveText([products.backpack, products.boltTShirt]);
  });

  test('an item can be removed from the cart', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.openCart();
    await cartPage.removeItem(products.backpack);

    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  test('continue shopping returns to the products page', async ({ page, inventoryPage, cartPage }) => {
    await inventoryPage.openCart();
    await cartPage.continueShoppingButton.click();

    await expect(page).toHaveURL(/inventory\.html/);
  });
});
