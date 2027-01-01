const {expect} = require('@playwright/test');
const {customFix} = require('../Util/Fixtutres.js');

customFix("Fixture test", async({customPage,createOrder})=>
{
    await customPage.goto("https://rahulshettyacademy.com/client/");
    await customPage.locator("button[routerlink*='myorders']").click();
   await customPage.locator("tbody").waitFor();
   await expect(customPage.getByText(createOrder.orderId)).toBeVisible();

})