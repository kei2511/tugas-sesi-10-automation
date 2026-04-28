const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const { expect } = require('chai');

describe('Saucedemo Login Test', function () {
    let driver;

    beforeEach(async function () {
        let options = new chrome.Options();
        options.addArguments('--headless'); // Set to headless as per best practice
        driver = await new Builder()
            .forBrowser('chrome')
            .setChromeOptions(options)
            .build();
    });

    afterEach(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    it('should login successfully with valid credentials', async function () {
        // Navigate to the login page
        await driver.get('https://www.saucedemo.com/');
        
        // Input valid credentials
        await driver.findElement(By.id('user-name')).sendKeys('standard_user');
        await driver.findElement(By.id('password')).sendKeys('secret_sauce');
        await driver.findElement(By.id('login-button')).click();

        // Validate successful login by checking if inventory list exists
        const inventoryList = await driver.wait(until.elementLocated(By.className('inventory_list')), 5000);
        expect(inventoryList).to.exist;
    });

    it('should fail to login with valid, but locked-out credentials (locked_out_user)', async function () {
        // Navigate to the login page
        await driver.get('https://www.saucedemo.com/');
        
        // Input locked out user credentials
        await driver.findElement(By.id('user-name')).sendKeys('locked_out_user');
        await driver.findElement(By.id('password')).sendKeys('secret_sauce');
        await driver.findElement(By.id('login-button')).click();

        // Validate error message
        const errorMessageElement = await driver.wait(until.elementLocated(By.css('[data-test="error"]')), 5000);
        const text = await errorMessageElement.getText();
        expect(text).to.contain('Epic sadface: Sorry, this user has been locked out.');
    });
});
