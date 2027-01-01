const { test, expect } = require('@playwright/test');

test("API body intercepting", async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    console.log(await page.title());
    await expect(page).toHaveTitle('Let\'s Shop');
    await page.locator("#userEmail").fill('madhan.dhanapandiyan.mdu@gmail.com');
    await page.locator("#userPassword").fill('Welcome@123');
    await page.locator("[name='login']").click();
    await page.locator(".card-body b").last().waitFor();
    const orderPage = page.locator(".btn-custom .fa-handshake-o");
    await orderPage.click();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b073405f1e24e33a3c9efb2'}));
    await page.locator("button:has-text('View')").first().click();
    await expect(page.locator(".blink_me")).toContainText("You are not authorize to view this order");
})