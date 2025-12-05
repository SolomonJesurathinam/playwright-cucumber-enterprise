import { BasePage } from './base-page.js'; // 1. Import BasePage
import { LOGIN_LOCATORS } from '../locators/login-locators.js';
import { logger } from '../utils/logger.js';

// 2. Extend BasePage
export class LoginPage extends BasePage {
    
    /**
     * @param {import('playwright').Page} page 
     */
    constructor(page) {
        super(page); // 3. Call Parent Constructor to initialize all wrappers
    }

    async navigateToLogin() {
        logger.info('Navigating to SauceDemo Login Page');
        await this.page.goto('https://www.saucedemo.com/');
    }

    /**
     * Business Logic: Performs the full login sequence
     */
    async performLogin(username, password) {
        // 4. Use 'this.ui' for interactions
        await this.ui.fill(LOGIN_LOCATORS.usernameInput, username, "Username Field");
        await this.ui.fill(LOGIN_LOCATORS.passwordInput, password, "Password Field");
        await this.ui.click(LOGIN_LOCATORS.loginButton, "Login Button");
    }

    /**
     * Verification: Checks if we are on the dashboard
     */
    async verifyLoginSuccess() {
        // 5. Use 'this.assert' for validations
        await this.assert.shouldHaveText(LOGIN_LOCATORS.inventoryHeader, 'Products');
        
        // Example: Extra check using hard assertion
        await this.assert.shouldBeVisible(LOGIN_LOCATORS.inventoryHeader);
        
        logger.info('✅ Login verified successfully');
    }

    /**
     * Verification: Checks for specific error message
     */
    async verifyLoginFailure(expectedError) {
        // 6. Example of Soft Assertion (Pass 'true' as 3rd argument)
        // If this text is wrong, it logs an error but CONTINUES the test.
        await this.assert.shouldHaveText(LOGIN_LOCATORS.errorMessage, expectedError, true);
        
        // We can also check if the error is visible (Hard assert)
        await this.assert.shouldBeVisible(LOGIN_LOCATORS.errorMessage);
        
        logger.info(`✅ Error message verified: "${expectedError}"`);
    }
}