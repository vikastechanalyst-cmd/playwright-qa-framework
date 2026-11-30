# Playwright + TypeScript Test Automation Framework

[![Playwright Tests](https://github.com/vikastechanalyst-cmd/playwright-qa-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/vikastechanalyst-cmd/playwright-qa-framework/actions/workflows/playwright.yml)

**[View the latest Allure test report](https://vikastechanalyst-cmd.github.io/playwright-qa-framework/)**

A sample framework showing how I structure UI and API test automation: Page Object Model, reusable fixtures, data-driven tests, CI on GitHub Actions, and Allure reporting. It tests two public practice applications: [SauceDemo](https://www.saucedemo.com) (a demo online shop) and [JSONPlaceholder](https://jsonplaceholder.typicode.com) (a demo REST API).

## What's covered

| Area | Tests |
|---|---|
| Login | Valid login, locked-out user, and data-driven invalid cases (wrong password, empty username, empty password) |
| Products | Product count, sorting by price and name, cart badge updates, logout |
| Cart | Items added, item removed, continue shopping |
| Checkout | End-to-end purchase, order total calculation, required-field validation |
| API | GET, filtered GET, POST, PUT, PATCH, DELETE, and 404 handling, with response shape checks |

UI tests run on **Chromium and Firefox**: 40 tests in total, including the login setup step.

## Tech stack

Playwright · TypeScript · Page Object Model · GitHub Actions · Allure Report · GitHub Pages

## Project structure

```
├── .github/workflows/playwright.yml   # CI: type check, tests, Allure report to GitHub Pages
├── config/env.ts                      # Base URLs and paths, overridable by environment variables
├── fixtures/pages.fixture.ts          # Injects page objects into tests
├── pages/                             # Page objects: locators and actions for each page
├── test-data/                         # Users, products, and a customer data factory
├── tests/
│   ├── setup/auth.setup.ts            # Logs in once and saves the session
│   ├── ui/                            # Login, products, cart, checkout
│   └── api/                           # Posts API
├── utils/                             # Price parsing and API response checks
└── playwright.config.ts               # Projects, reporters, retries, tracing
```

## Design decisions

- **Page Object Model.** Locators and page actions live in `pages/`. Tests contain only steps and assertions, so a UI change is fixed in one place.
- **Fixtures instead of setup code.** Page objects are injected through Playwright fixtures, so tests never construct them.
- **Log in once.** A setup project logs in and saves the session (`storageState`). Every UI test starts already logged in, which removes repeated login steps and speeds up the suite.
- **Stable locators.** Elements are found by `data-test` attributes (`getByTestId`) and accessible roles, never by XPath tied to page layout.
- **Independent tests.** Each test gets a fresh browser context and its own data, so tests run fully in parallel in any order.
- **Data-driven negative tests.** Invalid login cases are defined as data and generate one test each.
- **Money checked in cents.** Totals are compared as whole cents to avoid floating-point rounding errors.
- **Flakiness control.** No fixed waits; web-first assertions wait automatically. CI allows one retry and records a trace on retry for debugging.
- **Tags.** Critical paths are tagged `@smoke` for a fast check: `npm run test:smoke`.
- **CI pipeline.** Runs on every push and pull request, plus daily at 08:00 IST: type check → install browsers → run all tests → publish the Allure report to GitHub Pages.

## Run locally

Requires Node.js (LTS) and, for Allure reports, Java 8 or later.

```bash
npm ci
npx playwright install chromium firefox

npm test              # all tests
npm run test:smoke    # @smoke tests only
npm run test:web      # UI tests only
npm run test:api      # API tests only
npm run test:headed   # watch the browser

npm run report             # open the Playwright HTML report
npm run allure:generate    # build the Allure report
npm run allure:open        # open the Allure report
```

## Notes

- SauceDemo's login details are its public demo credentials. In a real project, credentials come from CI secrets or environment variables.
- JSONPlaceholder accepts write requests but doesn't save them, so write tests check the response only.

## Author

**Vikas Gulappagol** · QA Lead Engineer · [LinkedIn](https://www.linkedin.com/in/vikas-gulappagol-0b557110b/)
