import {test,expect} from '../util/baseTest';
import { testData } from '../test_data/testData';

test.describe('Login tests', () => {
    test(`01 - verify successful login`,async ({ loginPage, inventoryPage }) => {
        await loginPage.goto(testData.baseUrl);
        await loginPage.login(testData.username, testData.password);
        await inventoryPage.verifyInventoryPageDisplayed();
    });
    test(`C02 - verify login with invalid credentials`,async ({ loginPage }) => {
        await loginPage.goto(testData.baseUrl);
        await loginPage.login(testData.invalidUsername, testData.invalidPassword);
        await loginPage.verifyErrorMessage('Epic sadface: Username and password do not match any user in this service');
    });
    test(`C03 - verify login with empty credentials`,async ({ loginPage }) => {
        await loginPage.goto(testData.baseUrl);
        await loginPage.login('', '');
        await loginPage.verifyErrorMessage('Epic sadface: Username is required');
    });
});