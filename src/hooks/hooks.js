import { BeforeAll, AfterAll, Before, After, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, firefox, webkit } from 'playwright';
import { logger } from '../utils/logger.js';
import fs from 'fs';
import { parse } from 'path';
import { expect } from '@playwright/test';

let browser;


// Get timeout from ENV or use default
const CUCUMBER_TIMEOUT = process.env.CUCUMBER_TIMEOUT || 60000;
const ACTION_TIMEOUT = process.env.ACTION_TIMEOUT || 15000;
const EXPECT_TIMEOUT = process.env.EXPECT_TIMEOUT || 10000;

// ----------------------------------------------------------------------
// 1. CUCUMBER DEFAULT TIMEOUT
// This controls how long a step (e.g., "Given I login") can take.
// If your Playwright timeout is 30s, this MUST be higher (e.g. 60s).
// ----------------------------------------------------------------------
setDefaultTimeout(parseInt(CUCUMBER_TIMEOUT)); // E.g., 60 seconds

// ----------------------------------------------------------------------
// 2. EXPECT TIMEOUT (Assertions)
// This controls how long 'expect(locator).toBeVisible()' will retry.
// ----------------------------------------------------------------------
expect.configure({ timeout: parseInt(EXPECT_TIMEOUT) }); // 10 seconds (Default is 5s)

// 3. Setup Context & Page (Runs before EVERY Scenario)
Before(async function (scenario) {
    const browserType = process.env.BROWSER || 'chromium';

    logger.info(`🚀 Launching Browser: ${browserType}`);

    const isHeadless = process.env.HEADLESS === 'true' || process.env.CI === 'true';
    const launchOptions = {
        headless: isHeadless,
        slowMo: 0,
        args: []
    };

    switch (browserType) {
        case 'firefox':
            browser = await firefox.launch(launchOptions);
            break;
        case 'webkit':
            launchOptions.args.push('--width=1920', '--height=1080');
            browser = await webkit.launch(launchOptions);
            break;
        default:
            browser = await chromium.launch(launchOptions);
    }
    logger.info(`🎬 Starting Scenario: ${scenario.pickle.name}`);

    // Create new context with video recording enabled (optional)
    this.context = await browser.newContext({
        viewport: {
            width: 1920,
            height: 1080
        }, // Viewport null required for --start-maximized
        recordVideo: { dir: 'reports/videos/' }, // Record video
        ignoreHTTPSErrors: true
    });

    // Start Tracing (The "Black Box" Recorder)
    await this.context.tracing.start({
        screenshots: true,
        snapshots: true,
        sources: true
    });

    this.page = await this.context.newPage();

    // ------------------------------------------------------------------
    // 3. PLAYWRIGHT ACTION & NAVIGATION TIMEOUTS
    // This controls click(), fill(), getByText(), etc.
    // ------------------------------------------------------------------
    
    // Set default timeout for all actions (click, fill, hover)
    this.page.setDefaultTimeout(parseInt(ACTION_TIMEOUT)); // 15 seconds
    
    // Set default timeout specifically for navigation (page.goto)
    this.page.setDefaultNavigationTimeout(30 * 1000); // 30 seconds
});

// 4. Teardown & Reporting (Runs after EVERY Scenario)
After(async function (scenario) {
    const scenarioName = scenario.pickle.name.replace(/[^a-zA-Z0-9]/g, '_');
    const uniqueId = Date.now();

    if (scenario.result?.status === Status.FAILED) {
        logger.error(`❌ Scenario Failed: ${scenario.pickle.name}`);

        // 1. Take Screenshot
        const screenshotBuffer = await this.page.screenshot({
            fullPage: true,
            // path: '...'  <-- REMOVED! No more manual saving.
        });
        this.attach(screenshotBuffer, 'image/png');

        // 2. Stop Tracing & Save File
        const tracePath = `reports/traces/${scenarioName}_${uniqueId}_trace.zip`;
        await this.context.tracing.stop({ path: tracePath });

        // 3. Attach Trace to Allure Report (As a link or binary)
        // Note: Allure JS adapter handles file attachments, but we need to read it back
        // Or simply let the user know where it is.
        // For advanced Allure: using fs to read buffer and attach is best.
        // Here we keep it simple:
        this.attach(fs.readFileSync(tracePath), 'application/zip');
        logger.info(`Trace saved to: ${tracePath}`);
    } else {
        logger.info(`✅ Scenario Passed: ${scenario.pickle.name}`);
        // Stop tracing without saving to file
        await this.context.tracing.stop();
    }

    await this.page.close();
    await this.context.close();
    await browser.close();
    logger.info('🛑 Browser Closed');
});