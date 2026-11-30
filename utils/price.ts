/** Extracts the amount from text like "$29.99" or "Item total: $29.99". */
export function parseAmount(text: string): number {
  const match = text.match(/(\d+(?:\.\d{1,2})?)/);
  if (!match) throw new Error(`No amount found in "${text}"`);
  return Number(match[1]);
}

/** Money is compared in whole cents to avoid floating-point rounding errors. */
export function toCents(amount: number): number {
  return Math.round(amount * 100);
}
