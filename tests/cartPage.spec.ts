import {test} from '../util/baseTest';
import { testData } from '../test_data/testData';

test.describe('Cart tests', () => { 
    test.beforeEach(async ({ loginPage, inventoryPage }) => {
        await loginPage.goto(testData.baseUrl);
        await loginPage.login(testData.username, testData.password);
        await inventoryPage.verifyInventoryPageDisplayed(); 
    });

    test(`TC06 - verify added item display in cart`,async ({ inventoryPage, cartPage }) => {
        await inventoryPage.addBackpackToCart();
        await inventoryPage.navigateToCart();
        await cartPage.verifyCartPageDisplayed();
        await cartPage.verifyBackpackInCart();
    });
    test(`TC07 - verify continue shopping is working `,async ({ inventoryPage, cartPage}) => {
        await inventoryPage.addBackpackToCart();
        await inventoryPage.navigateToCart();
        await cartPage.verifyCartPageDisplayed();
        await cartPage.continueShopping();
        await inventoryPage.verifyInventoryPageDisplayed();
    });
});