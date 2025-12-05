import { BasePage } from './base-page.js';
import { CHECKOUT_LOCATORS } from '../locators/checkout-locators.js';
import { logger } from '../utils/logger.js';

export class CheckoutPage extends BasePage {
    constructor(page) {
        super(page);
    }

    async addItemToCart() {
        logger.info('Adding Backpack to cart...');
        await this.ui.click(CHECKOUT_LOCATORS.addToCartBackpack, "Add to Cart Button");
    }

    async verifyCartBadge(count) {
        await this.assert.shouldHaveText(CHECKOUT_LOCATORS.shoppingCartBadge, count);
    }

    async proceedToCheckout() {
        logger.info('Navigating to Checkout...');
        await this.ui.click(CHECKOUT_LOCATORS.cartLink, "Cart Icon");
        await this.ui.click(CHECKOUT_LOCATORS.checkoutButton, "Checkout Button");
    }

    async fillCheckoutForm(firstName, lastName, zip) {
        await this.ui.fill(CHECKOUT_LOCATORS.firstNameInput, firstName, "First Name");
        await this.ui.fill(CHECKOUT_LOCATORS.lastNameInput, lastName, "Last Name");
        await this.ui.fill(CHECKOUT_LOCATORS.postalCodeInput, zip, "Zip Code");
        await this.ui.click(CHECKOUT_LOCATORS.continueButton, "Continue Button");
    }

    async completeOrder() {
        await this.ui.click(CHECKOUT_LOCATORS.finishButton, "Finish Button");
    }

    async verifyOrderSuccess() {
        await this.assert.shouldHaveText(CHECKOUT_LOCATORS.completeHeader, 'Thank you for your order!');
        logger.info('✅ Order placed successfully!');
    }
}