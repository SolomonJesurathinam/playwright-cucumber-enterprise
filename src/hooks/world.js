import { setWorldConstructor, World } from '@cucumber/cucumber';

class CustomWorld extends World {
    constructor({ attach, log, parameters }) {
        super({ attach, log, parameters });
        this.page = null;
        this.context = null;
    }

    /**
     * Helper to attach a screenshot to the report
     * @param {string} name - The name of the screenshot
     */
    async attachScreenshot(name) {
        const screenshot = await this.page.screenshot({ path: `./reports/screenshots/${name}.png`, fullPage: true });
        this.attach(screenshot, 'image/png');
    }
}

setWorldConstructor(CustomWorld);