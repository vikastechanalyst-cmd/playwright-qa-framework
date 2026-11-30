import { test, expect } from '../../fixtures/pages.fixture';
import type { CartPage } from '../../pages/CartPage';
import type { InventoryPage } from '../../pages/InventoryPage';
import { newCustomer } from '../../test-data/customers';
import { products } from '../../test-data/products';
import { toCents } from '../../utils/price';

/** Adds the given products and moves to the customer-details step. */
async function startCheckout(inventoryPage: InventoryPage, cartPage: CartPage, items: string[]) {
  for (const item of items) {
    await inventoryPage.addToCart(item);
  }
  await inventoryPage.openCart();
  await cartPage.checkout();
}

test.describe('Checkout', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('user can complete a purchase end to end', { tag: '@smoke' }, async ({
    inventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    await test.step('add two products and open checkout', async () => {
      await startCheckout(inventoryPage, cartPage, [products.backpack, products.bikeLight]);
    });

    await test.step('enter customer details', async () => {
      await checkoutInfoPage.fillDetails(newCustomer());
      await checkoutInfoPage.submit();
    });

    await test.step('review the order and finish', async () => {
      await expect(checkoutOverviewPage.items).toHaveCount(2);
      await checkoutOverviewPage.finish();
    });

    await test.step('see the confirmation and an empty cart', async () => {
      await expect(checkoutCompletePage.header).toHaveText('Thank you for your order!');
      await expect(inventoryPage.cartBadge).toHaveCount(0);
    });
  });

  test('order totals add up correctly', async ({ inventoryPage, cartPage, checkoutInfoPage, checkoutOverviewPage }) => {
    await startCheckout(inventoryPage, cartPage, [products.backpack, products.boltTShirt]);
    await checkoutInfoPage.fillDetails(newCustomer());
    await checkoutInfoPage.submit();

    const itemPrices = await checkoutOverviewPage.getItemPrices();
    const { subtotal, tax, total } = await checkoutOverviewPage.getAmounts();
    const itemsInCents = itemPrices.reduce((sum, price) => sum + toCents(price), 0);

    expect(toCents(subtotal)).toBe(itemsInCents);
    expect(toCents(total)).toBe(toCents(subtotal) + toCents(tax));
  });

  test('first name is required', async ({ inventoryPage, cartPage, checkoutInfoPage }) => {
    await startCheckout(inventoryPage, cartPage, [products.backpack]);
    await checkoutInfoPage.fillDetails(newCustomer({ firstName: '' }));
    await checkoutInfoPage.submit();

    await expect(checkoutInfoPage.errorMessage).toContainText('First Name is required');
  });
});
