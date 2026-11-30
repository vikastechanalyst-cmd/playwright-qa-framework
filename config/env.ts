/** Central place for environment settings. Override any value with an environment variable. */
export const UI_BASE_URL = process.env.UI_BASE_URL ?? 'https://www.saucedemo.com';
export const API_BASE_URL = process.env.API_BASE_URL ?? 'https://jsonplaceholder.typicode.com';

/** Where the logged-in browser session is saved by the setup project and reused by UI tests. */
export const STORAGE_STATE = 'playwright/.auth/standard-user.json';
