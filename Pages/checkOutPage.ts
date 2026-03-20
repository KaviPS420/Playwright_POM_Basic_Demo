import { Locator, Page, expect } from '@playwright/test';
export class CheckOutPage {
    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly postalCodeInput: Locator;
    private readonly continueButton: Locator;
    private readonly finishButton: Locator;
    private readonly checkoutTitle: Locator;
    private readonly completeHeader: Locator;
    private readonly errorMessage: Locator;

    constructor(private readonly page: Page) {
        this.firstNameInput = this.page.getByPlaceholder('First Name');
        this.lastNameInput = this.page.getByPlaceholder('Last Name');
        this.postalCodeInput = this.page.getByPlaceholder('Zip/Postal Code');
        this.continueButton = this.page.locator('[data-test="continue"]');
        this.finishButton = this.page.locator('[data-test="finish"]');
        this.checkoutTitle = this.page.locator('.title');
        this.completeHeader = this.page.locator('.complete-header');
        this.errorMessage = this.page.locator('[data-test="error"]');
    }

    async verifyCheckoutPageDisplayed() {
        await expect(this.checkoutTitle).toHaveText('Checkout: Your Information');
    }
    async fillCheckoutInformation(firstName: string, lastName: string, postalCode: string) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }
    async continueToOverview() {
        await this.continueButton.click();
    }   
    async finishCheckout() {        
        await this.finishButton.click();
    }
    async verifyCheckoutComplete() {
        await expect(this.completeHeader).toHaveText('Thank you for your order!');
    }   

    async verifyErrorMessage(expectedMessage: string) {
        await expect(this.errorMessage).toHaveText(expectedMessage);
        await expect(this.errorMessage).toBeVisible();
    }
}