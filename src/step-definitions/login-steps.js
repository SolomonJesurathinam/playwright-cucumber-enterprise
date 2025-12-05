import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../pages/login-page.js';

Given('I am on the login page', async function () {
    // this.page is injected by the World (hooks.js)
    this.loginPage = new LoginPage(this.page); 
    await this.loginPage.navigateToLogin();
});

When('I login with {string} and {string}', async function (username, password) {
    await this.loginPage.performLogin(username, password);
});

Then('I should see the inventory page', async function () {
    await this.loginPage.verifyLoginSuccess();
});

Then('I should see the error message {string}', async function (errorMessage) {
    await this.loginPage.verifyLoginFailure(errorMessage);
});