import { logger } from '../utils/logger.js';

export class DropdownActions {
    constructor(page) {
        this.page = page;
    }

    // --- NATIVE <SELECT> ---
    async selectByText(locator, text, description) {
        logger.info(`🔽 Select by Text "${text}": ${description}`);
        await this.page.locator(locator).selectOption({ label: text });
    }

    async selectByValue(locator, value, description) {
        logger.info(`🔽 Select by Value "${value}": ${description}`);
        await this.page.locator(locator).selectOption({ value: value });
    }

    async selectByIndex(locator, index, description) {
        logger.info(`🔽 Select by Index "${index}": ${description}`);
        await this.page.locator(locator).selectOption({ index: index });
    }

    async selectMultiOptions(locator, valuesArray, description) {
        // Example: valuesArray = ['Apple', 'Banana']
        logger.info(`🔽 Multi Select: ${description}`);
        await this.page.locator(locator).selectOption(valuesArray);
    }

    // --- CUSTOM / BOOTSTRAP DROPDOWNS ---
    async selectBootstrapDropdown(triggerLoc, optionLoc, textToSelect) {
        logger.info(`🔽 Custom Dropdown Select: "${textToSelect}"`);
        await this.page.locator(triggerLoc).click();
        
        // Wait for list to open then click specific option
        const option = this.page.locator(optionLoc).filter({ hasText: textToSelect });
        await option.scrollIntoViewIfNeeded();
        await option.click();
    }
    
    // Select from a dynamic list using exact text match
    async selectFromList(listLocator, exactText) {
         logger.info(`🔽 Selecting from list: "${exactText}"`);
         await this.page.locator(listLocator).getByText(exactText, { exact: true }).click();
    }
}