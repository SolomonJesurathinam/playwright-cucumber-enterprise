export const LOGIN_LOCATORS = {
    // We use data-test attributes which are best practice for Playwright
    usernameInput: '[data-test="username"]',
    passwordInput: '[data-test="password"]',
    loginButton: '[data-test="login-button"]',
    
    // Validation messages
    errorMessage: '[data-test="error"]',
    
    // Inventory Page (To verify successful login)
    inventoryHeader: '.title'
};