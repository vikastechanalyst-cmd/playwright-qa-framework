import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { parseAmount } from '../utils/price';

/** Checkout step two: order summary and totals. */
export class CheckoutOverviewPage extends BasePage {
  readonly path = '/checkout-step-two.html';
  readonly items: Locator;
  readonly itemPrices: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;

  constructor(page: Page) {
    super(page);
    this.items = page.getByTestId('inventory-item');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.subtotalLabel = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
    this.finishButton = page.getByTestId('finish');
  }

  async getItemPrices(): Promise<number[]> {
    const texts = await this.itemPrices.allTextContents();
    return texts.map(parseAmount);
  }

  async getAmounts(): Promise<{ subtotal: number; tax: number; total: number }> {
    return {
      subtotal: parseAmount(await this.subtotalLabel.innerText()),
      tax: parseAmount(await this.taxLabel.innerText()),
      total: parseAmount(await this.totalLabel.innerText()),
    };
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
