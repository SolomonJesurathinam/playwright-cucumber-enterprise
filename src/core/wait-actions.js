import { logger } from '../utils/logger.js';

export class WaitActions {
    constructor(page) {
        this.page = page;
    }

    async pause(ms) {
        logger.info(`zzz Pausing for ${ms}ms`);
        await this.page.waitForTimeout(ms);
    }

    async waitForUrl(partialUrl) {
        logger.info(`⏳ Waiting for URL to contain: "${partialUrl}"`);
        await this.page.waitForURL(`**/*${partialUrl}*`, { timeout: 15000 });
    }

    async waitForSelector(locator) {
        logger.info(`⏳ Waiting for element: ${locator}`);
        await this.page.locator(locator).waitFor({ state: 'visible' });
    }

    async waitForInvisibility(locator) {
        logger.info(`⏳ Waiting for element to disappear: ${locator}`);
        await this.page.locator(locator).waitFor({ state: 'hidden' });
    }

    /**
     * Wait for API calls to settle (Good for loading spinners)
     */
    async waitForNetworkIdle() {
        logger.info(`⏳ Waiting for Network Idle...`);
        await this.page.waitForLoadState('networkidle');
    }

    /**
     * Wait for a specific text to appear inside an element
     */
    async waitForText(locator, text) {
        logger.info(`⏳ Waiting for "${text}" in ${locator}`);
        await this.page.locator(locator).filter({ hasText: text }).waitFor();
    }
}