export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

/** Creates fresh customer data for each test, with optional overrides for negative cases. */
export function newCustomer(overrides: Partial<Customer> = {}): Customer {
  const id = Math.floor(Math.random() * 10_000);
  return { firstName: `Test${id}`, lastName: 'User', postalCode: '560001', ...overrides };
}
