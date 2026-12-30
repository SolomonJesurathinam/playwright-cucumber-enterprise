# Playwright Cucumber Enterprise

Enterprise-grade BDD end-to-end test automation framework combining **Playwright**, **Cucumber.js**, **Allure reporting**, and structured **Winston** logging.

## Key Features

- **Cross-Browser Execution:** Run suites against Chromium, Firefox, and WebKit via `cross-env`
- **BDD Workflows:** Gherkin feature files powered by `@cucumber/cucumber` with `@cucumber/pretty-formatter`
- **Rich Reporting:** Automated Allure reports (`allure-cucumberjs`, `allure-commandline`) and archive scripts
- **Structured Logging:** Winston logger + clean result housekeeping

## Tech Stack

- `@playwright/test` & `playwright`
- `@cucumber/cucumber`
- `allure-cucumberjs` & `allure-commandline`
- `winston`, `dotenv`, `fs-extra`

## Getting Started

```bash
npm install
npx playwright install
```

## Available Scripts

```bash
npm test                 # Run default test suite
npm run test:chrome      # Run on Chrome / Chromium
npm run test:firefox     # Run on Firefox
npm run test:webkit      # Run on WebKit
npm run report:archive   # Generate and archive Allure report
npm run clean            # Clean previous test results
```
