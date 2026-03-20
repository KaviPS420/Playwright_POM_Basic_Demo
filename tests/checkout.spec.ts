import {test} from '../util/baseTest';
import { testData } from '../test_data/testData';
import { CheckOutPage } from '../Pages/checkOutPage';

test.describe('Cart tests', () => {
    test.beforeEach(async ({ loginPage, inventoryPage, cartPage }) => {
        await loginPage.goto(testData.baseUrl);
        await loginPage.login(testData.username, testData.password);
        await inventoryPage.verifyInventoryPageDisplayed();

    });

    test(`TC08 - verify checkout process`,async ({ inventoryPage, cartPage, checkOutPage }) => {
        await inventoryPage.addBackpackToCart();
        await inventoryPage.navigateToCart();
        await cartPage.verifyCartPageDisplayed();
        await cartPage.navigateToCheckout
        await checkOutPage.verifyCheckoutPageDisplayed();
        await checkOutPage.fillCheckoutInformation(testData.firstName, testData.lastName, testData.postalCode);
        await checkOutPage.continueToOverview();
        await checkOutPage.finishCheckout();
    });

});