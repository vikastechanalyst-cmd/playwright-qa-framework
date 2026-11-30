/**
 * SauceDemo's public demo accounts. In a real project, credentials come from
 * CI secrets or environment variables, never from the repository.
 */
const password = process.env.SAUCE_PASSWORD ?? 'secret_sauce';

export const users = {
  standard: { username: 'standard_user', password },
  lockedOut: { username: 'locked_out_user', password },
} as const;
