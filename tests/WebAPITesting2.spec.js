const {test, expect, request} = require('@playwright/test');
let webContext;
test.beforeAll(async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    console.log(await page.title());
    await expect(page).toHaveTitle('Let\'s Shop');
    await page.locator("#userEmail").fill('madhan.dhanapandiyan.mdu@gmail.com');
    await page.locator("#userPassword").fill('Welcome@123');
    await page.locator("[name='login']").click();
    await expect(page.locator(".card-body").first()).toBeVisible();
    await context.storageState({path: 'state.json'});
    webContext = await browser.newContext({storageState:'state.json'});
}
)
test('browser context test', async () => 
{
    const page = await webContext.newPage();
    await page.goto('https://rahulshettyacademy.com/client');
    const product = page.locator(".card-body");
    const productName = "iphone 13 pro";    
    await page.locator(".card-body b").last().waitFor();
    console.log(await page.locator(".card-body b").allTextContents());
    const count = await product.count();
    for (let i=0; i < count; i++) {
        if (await product.nth(i).locator("b").textContent() === productName)
            {
               await product.nth(i).locator("text =  Add To Cart").click();
            break;}
        }
        await page.locator("[routerlink*='cart']").click();
        await page.locator("div li").first().waitFor();
        const productInCart = await page.locator("h3:has-text('iphone 13 pro')").isVisible();
        expect(productInCart).toBeTruthy();
        await page.locator("text=Checkout").click();
        await page.locator("div input").nth(1).fill("012");
        await page.locator("div input").nth(2).fill("Kamal");
        const dropdown = page.locator("[placeholder*='Country']");
        await dropdown.pressSequentially('India', {delay: 150});
        const countValues = page.locator(".ta-results");
        await countValues.waitFor();
        const country = await countValues.locator("button").count();
for (let i=0; i < country; ++i) {
        const text = await countValues.locator("button").nth(i).textContent();
        if(text === " India")
        {
            await countValues.locator("button").nth(i).click();
            break;  
        }
    }
    const emailId = await page.locator(".user__name [type=text]").first().textContent();
    await expect(page.locator(".user__name [type=text]").first()).toHaveText(emailId);
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = (await page.locator(".em-spacer-1 .ng-star-inserted").innerText()).replace(/\|/g, "").trim();
    console.log(orderId);
    const orderPage = page.locator(".btn-custom .fa-handshake-o");
    await orderPage.click();
    const orderRow = page.locator("tbody tr").filter({ hasText: orderId });
    await expect(orderRow).toHaveCount(1);
    await orderRow.locator(".btn-primary").click();
    await expect (page.locator(".email-title")).toHaveText(" order summary ");
    });