import {test} from '../util/baseTest';
import { testData } from '../test_data/testData';


test.describe('Inventory tests', () => {
    test.beforeEach(async ({ loginPage, inventoryPage }) => {
        await loginPage.goto(testData.baseUrl);
        await loginPage.login(testData.username, testData.password);
        await inventoryPage.verifyInventoryPageDisplayed();
    });

    test(`TC04 - verify inventory page displayed`,async ({ inventoryPage }) => {
        await inventoryPage.verifyInventoryPageDisplayed();
    });
    test(`TC05 - verify adding backpack to cart`,async ({ inventoryPage, cartPage }) => {
        await inventoryPage.addBackpackToCart();
            
    }
    );

    test('TC09 - verify bike light added to cart', async ({ inventoryPage, cartPage }) => {
        await inventoryPage.bikeLightToCart();
        await inventoryPage.navigateToCart();
    });
});