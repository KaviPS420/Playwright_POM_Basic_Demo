import { Locator, Page, expect } from '@playwright/test';

export class CartPage {
    private readonly cartTitle: Locator;
    private readonly checkoutButton: Locator;
    private readonly cartItems: Locator;
    private readonly continueShoppingButton: Locator;
    private readonly backpackItem: Locator;

    constructor(private readonly page: Page) {
        this.cartTitle = this.page.locator('.title');
        this.checkoutButton = this.page.locator('[data-test="checkout"]');
        this.cartItems = this.page.locator('.cart_item');
        this.continueShoppingButton = this.page.locator('[data-test="continue-shopping"]');
        this.backpackItem = this.page.locator('.cart_item').filter({ hasText: 'Sauce Labs Backpack' });
    }

    async verifyCartPageDisplayed() {
        await expect(this.cartTitle).toHaveText('Your Cart');
    }   
    async verifyBackpackInCart() {
        await expect(this.backpackItem).toBeVisible();
    }   
    async navigateToCheckout() {
        await this.checkoutButton.click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }           

}