import { logger } from '../utils/logger.js';

export class UiActions {
    constructor(page) {
        this.page = page;
    }

    // --- CLICKS ---
    async click(locator, description) {
        await this.runAction(`Click: ${description}`, async () => {
            await this.page.locator(locator).click();
        });
    }

    async doubleClick(locator, description) {
        await this.runAction(`Double Click: ${description}`, async () => {
            await this.page.locator(locator).dblclick();
        });
    }

    async forceClick(locator, description) {
        // Useful for elements covered by other elements (like overlays)
        await this.runAction(`Force Click: ${description}`, async () => {
            await this.page.locator(locator).click({ force: true });
        });
    }

    async rightClick(locator, description) {
        await this.runAction(`Right Click: ${description}`, async () => {
            await this.page.locator(locator).click({ button: 'right' });
        });
    }

    // --- INPUTS ---
    async fill(locator, value, description) {
        await this.runAction(`Fill "${value}": ${description}`, async () => {
            const el = this.page.locator(locator);
            await el.clear(); // Good practice to clear first
            await el.fill(value);
        });
    }

    async typeSensitively(locator, value, description) {
        // Use this for passwords so logs don't show the actual text
        await this.runAction(`Type Secret ****: ${description}`, async () => {
            await this.page.locator(locator).fill(value);
        });
    }

    async clear(locator, description) {
        await this.runAction(`Clear field: ${description}`, async () => {
            await this.page.locator(locator).clear();
        });
    }

    async pressKey(key, description) {
        // Keys: 'Enter', 'Escape', 'Tab', 'ArrowDown'
        await this.runAction(`Press Key "${key}": ${description}`, async () => {
            await this.page.keyboard.press(key);
        });
    }

    // --- CHECKBOXES ---
    async check(locator, description) {
        await this.runAction(`Check: ${description}`, async () => {
            await this.page.locator(locator).check();
        });
    }

    async uncheck(locator, description) {
        await this.runAction(`Uncheck: ${description}`, async () => {
            await this.page.locator(locator).uncheck();
        });
    }

    // --- ADVANCED ---
    async hover(locator, description) {
        await this.runAction(`Hover: ${description}`, async () => {
            await this.page.locator(locator).hover();
        });
    }

    async dragAndDrop(sourceLoc, targetLoc, description) {
        await this.runAction(`Drag & Drop: ${description}`, async () => {
            await this.page.locator(sourceLoc).dragTo(this.page.locator(targetLoc));
        });
    }

    async uploadFile(locator, filePath, description) {
        await this.runAction(`Upload File: ${description}`, async () => {
            await this.page.locator(locator).setInputFiles(filePath);
        });
    }

    async scrollToElement(locator, description) {
        await this.runAction(`Scroll to: ${description}`, async () => {
            await this.page.locator(locator).scrollIntoViewIfNeeded();
        });
    }

    /**
     * Helper to wrap all actions with logging and error handling
     */
    async runAction(logMessage, action) {
        try {
            logger.info(`⚡ ${logMessage}`);
            await action();
        } catch (error) {
            logger.error(`❌ FAILED: ${logMessage}`);
            throw error;
        }
    }
}