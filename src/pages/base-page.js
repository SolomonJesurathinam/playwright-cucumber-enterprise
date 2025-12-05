import { UiActions } from '../core/ui-actions.js';
import { DropdownActions } from '../core/dropdown-actions.js';
import { Assert } from '../core/assertion-wrapper.js';
import { WaitActions } from '../core/wait-actions.js';

export class BasePage {
    constructor(page) {
        this.page = page;
        
        // Inject all wrappers
        this.ui = new UiActions(page);
        this.dropdown = new DropdownActions(page);
        this.assert = new Assert(page);
        this.wait = new WaitActions(page);
    }
    
    // Example usage in a child page:
    // await this.ui.click(LOCATOR);
    // await this.assert.shouldHaveText(LOCATOR, "Welcome", true); // Soft assert
}