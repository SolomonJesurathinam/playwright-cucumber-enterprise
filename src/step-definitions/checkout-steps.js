import { When, Then } from '@cucumber/cucumber';
import { CheckoutPage } from '../pages/checkout-page.js';
import {DataUtils} from '../utils/data-utils.js';

// 1. Load ONLY Payment Data
const paymentData = DataUtils.getTestData('payment.json');

When('I add the {string} to the cart', async function (item) {
    this.checkoutPage = new CheckoutPage(this.page);
    await this.checkoutPage.addItemToCart();
});

Then('the cart badge should show {string}', async function (count) {
    await this.checkoutPage.verifyCartBadge(count);
});

When('I proceed to checkout', async function () {
    await this.checkoutPage.proceedToCheckout();
});

When('I fill the checkout form', async function () {
    // Cucumber Data Table: [{ firstName: 'John', lastName: 'Doe', zip: '12345' }]
    const validUser = paymentData.validUser;
    await this.checkoutPage.fillCheckoutForm(validUser.firstName, validUser.lastName, validUser.zip);
});

When('I finish the order', async function () {
    await this.checkoutPage.completeOrder();
});

Then('I should see the order confirmation message', async function () {
    await this.checkoutPage.verifyOrderSuccess();
});