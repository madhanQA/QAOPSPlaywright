const base = require('@playwright/test');
const {expect} = require('@playwright/test');
const { APIUtilis } = require('./APIUtilis.js');
const { request } = require('@playwright/test');
const loginPayLoad = { userEmail: "madhan.dhanapandiyan.mdu@gmail.com", userPassword: "Welcome@123" };
const orderPayLoad = { "orders": [{ "country": "Cuba", "productOrderedId": "6960ea76c941646b7a8b3dd5" }] };

exports.customFix = base.test.extend(
    {
        customPage: async ({ browser }, use) => {

            const context = await browser.newContext();
            const page = await context.newPage();
            await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
            console.log(await page.title());
            await expect(page).toHaveTitle('Let\'s Shop');
            await page.locator("#userEmail").fill('madhan.dhanapandiyan.mdu@gmail.com');
            await page.locator("#userPassword").fill('Welcome@123');
            await page.locator("[name='login']").click();
            await page.locator(".card-body b").last().waitFor();
            await use(page);
        },
        createOrder: async ({ }, use) => {
            const apiContext = await request.newContext();
            const aPIUtilis = new APIUtilis(apiContext, loginPayLoad);
            const response = await aPIUtilis.createOrder(orderPayLoad);
            await use(response);

        }
    }
)