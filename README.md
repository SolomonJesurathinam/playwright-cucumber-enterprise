<div align="center">

# Playwright Cucumber Enterprise (v3.0)

**Cross-browser BDD automation framework combining Playwright, Cucumber.js, Allure single-file reports, Flaky Test Retry Analytics, and GitHub Actions Step Summaries.**

![CI](https://github.com/SolomonJesurathinam/playwright-cucumber-enterprise/actions/workflows/ci.yml/badge.svg)
![Playwright](https://img.shields.io/badge/Browser-Playwright-2EAD33?style=flat-square)
![Cucumber](https://img.shields.io/badge/BDD-Cucumber.js-23D96C?style=flat-square)
![Allure](https://img.shields.io/badge/Reports-Allure_+_Flaky_Analyzer-F59E0B?style=flat-square)

</div>

---

## Architecture

```mermaid
flowchart LR
    Feat["Gherkin Feature Files (.feature)"] --> Runner["scripts/run-test.js<br/>(--tags · --parallel · --retry)"]
    Runner --> PW["Playwright Browser Engine<br/>Chrome · Firefox · WebKit"]
    PW --> Allure["Allure Single-File HTML Archive"]
    PW --> Summary["scripts/summary-report.js<br/>JSON + GitHub Step Summary"]
    PW --> Flaky["scripts/flaky-analyzer.js<br/>Flakiness Index & Retry Detector"]
```

---

## Standout Features (v3.0)

- **Cross-Browser BDD:** Execute Gherkin suites on Chromium, Firefox, or WebKit (`test:chrome`, `test:firefox`, `test:webkit`)
- **Flaky Test & Retry Analyzer (`scripts/flaky-analyzer.js`):** Automatically flags scenarios that fail on attempt 1 and pass on retry with a Flakiness Index
- **Executive Run Summaries (`scripts/summary-report.js`):** Generates `reports/run-summary.json` and writes Markdown tables straight into `$GITHUB_STEP_SUMMARY`
- **Tagged & Parallel Execution:** Built-in `test:smoke` (`--tags @smoke`), `test:parallel` (`--parallel 2 --retry 1`), and `test:headless` scripts

## Getting Started

```bash
cp .env.example .env
npm install && npx playwright install
```

## Commands

```bash
npm test                 # Run default Cucumber + Playwright suite
npm run test:chrome      # Run on Chromium
npm run test:firefox     # Run on Firefox
npm run test:webkit      # Run on WebKit
npm run test:smoke       # Run @smoke scenarios
npm run test:parallel    # Parallel execution with auto-retries
npm run report:summary   # Generate JSON & GitHub Step Summary table
npm run report:flaky     # Detect flaky retried scenarios
npm run test:unit        # Run framework unit tests (no browser required)
```
