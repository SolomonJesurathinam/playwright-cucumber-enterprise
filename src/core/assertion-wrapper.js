import { expect } from '@playwright/test';
import { logger } from '../utils/logger.js';

export class Assert {
    constructor(page) {
        this.page = page;
    }

    // --- VISIBILITY ---
    async shouldBeVisible(locator, isSoft = false) {
        await this.performAssert(`Assert Visible: ${locator}`, isSoft, async (e) => {
            await e.toBeVisible();
        }, locator);
    }

    async shouldBeHidden(locator, isSoft = false) {
        await this.performAssert(`Assert Hidden: ${locator}`, isSoft, async (e) => {
            await e.toBeHidden();
        }, locator);
    }

    // --- TEXT CONTENT ---
    async shouldHaveText(locator, expectedText, isSoft = false) {
        await this.performAssert(`Assert Exact Text: "${expectedText}"`, isSoft, async (e) => {
            await e.toHaveText(expectedText);
        }, locator);
    }

    async shouldContainText(locator, partialText, isSoft = false) {
        await this.performAssert(`Assert Contains Text: "${partialText}"`, isSoft, async (e) => {
            await e.toContainText(partialText);
        }, locator);
    }

    // --- INPUT VALUES ---
    async shouldHaveValue(locator, expectedValue, isSoft = false) {
        await this.performAssert(`Assert Value: "${expectedValue}"`, isSoft, async (e) => {
            await e.toHaveValue(expectedValue);
        }, locator);
    }

    // --- ATTRIBUTES (Class, ID, Href) ---
    async shouldHaveAttribute(locator, attrName, attrValue, isSoft = false) {
        await this.performAssert(`Assert Attribute [${attrName}="${attrValue}"]`, isSoft, async (e) => {
            await e.toHaveAttribute(attrName, attrValue);
        }, locator);
    }

    // --- STATES ---
    async shouldBeEnabled(locator, isSoft = false) {
        await this.performAssert(`Assert Enabled: ${locator}`, isSoft, async (e) => {
            await e.toBeEnabled();
        }, locator);
    }

    async shouldBeDisabled(locator, isSoft = false) {
        await this.performAssert(`Assert Disabled: ${locator}`, isSoft, async (e) => {
            await e.toBeDisabled();
        }, locator);
    }

    async shouldBeChecked(locator, isSoft = false) {
        await this.performAssert(`Assert Checked: ${locator}`, isSoft, async (e) => {
            await e.toBeChecked();
        }, locator);
    }

    // --- URL & TITLE ---
    async shouldHaveUrl(partialUrl, isSoft = false) {
        try {
            const expectInstance = isSoft ? expect.soft(this.page) : expect(this.page);
            await expectInstance.toHaveURL(new RegExp(partialUrl));
            logger.info(`✅ [PASS] URL contains: "${partialUrl}"`);
        } catch (error) {
            this.handleError(`URL mismatch. Current: ${this.page.url()}`, isSoft, error);
        }
    }

    async shouldHaveTitle(partialTitle, isSoft = false) {
        try {
            const expectInstance = isSoft ? expect.soft(this.page) : expect(this.page);
            await expectInstance.toHaveTitle(new RegExp(partialTitle));
            logger.info(`✅ [PASS] Title contains: "${partialTitle}"`);
        } catch (error) {
            this.handleError(`Title mismatch.`, isSoft, error);
        }
    }

    /**
     * Internal helper to handle the Hard/Soft logic to avoid code duplication
     */
    async performAssert(description, isSoft, assertFn, locator) {
        try {
            const element = this.page.locator(locator);
            const expectInstance = isSoft ? expect.soft(element) : expect(element);
            await assertFn(expectInstance);
            logger.info(`✅ [PASS] ${description}`);
        } catch (error) {
            this.handleError(description, isSoft, error);
        }
    }

    handleError(description, isSoft, error) {
        logger.error(`❌ [FAIL] ${description}`);
        if (!isSoft) throw error; // Only throw if it is HARD assert
    }
}