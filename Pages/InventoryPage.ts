import { Locator, Page, expect } from "@playwright/test";

export class InventoryPage {
    private readonly title: Locator;
    private readonly inventoryItems: Locator;
    private readonly cartLink: Locator;
    private readonly burgerMenuButton: Locator;
    private readonly logoutLink: Locator;
    private readonly addBackpacktoCartButton: Locator;
    private readonly removeBackpackFromCartButton: Locator;
    private readonly sortDropdown: Locator;

    constructor(private readonly page: Page) {
        this.title = this.page.locator('.title');
        this.inventoryItems = this.page.locator('.inventory_item');
        this.cartLink = this.page.locator('.shopping_cart_link');
        this.burgerMenuButton = this.page.locator('#react-burger-menu-btn');
        this.logoutLink = this.page.locator('#logout_sidebar_link');
        this.addBackpacktoCartButton = this.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.removeBackpackFromCartButton = this.page.locator('[data-test="remove-sauce-labs-backpack"]');
        this.sortDropdown = this.page.locator('[data-test="product_sort_container"]');
    }

    async verifyInventoryPageDisplayed() {
        await expect(this.title).toHaveText('Products');
       
    }
    async addBackpackToCart() {
        await this.addBackpacktoCartButton.click();
    }   
    async bikeLightToCart() {
        await this.page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    }
    async removeBackpackFromCart() {
        await this.removeBackpackFromCartButton.click();
    }
    async navigateToCart() {
        await this.cartLink.click();
    }   }