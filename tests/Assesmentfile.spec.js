const {test, expect} = require('@playwright/test');
const { text } = require('node:stream/consumers');

test('browser context test', async ({browser}) => 
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const product = page.locator(".card-body");
    const productName = "iphone 13 pro";
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    console.log(await page.title());
    await expect(page).toHaveTitle('Let\'s Shop');
    await page.locator("#userEmail").fill('madhan.dhanapandiyan.mdu@gmail.com');
    await page.locator("#userPassword").fill('Welcome@123');
    await page.locator("[name='login']").click();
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
    //const table = page.locator("table");
    //const myOrder = table.locator("th:has-text('Order ID')");  
    //await myOrder.locator("td .btn-primary").click();    
    //const orderId = (await page.locator(".em-spacer-1 .ng-star-inserted").innerText()).trim();
const orderRow = page.locator("tbody tr").filter({ hasText: orderId });
await expect(orderRow).toHaveCount(1);
await orderRow.locator(".btn-primary").click();
await expect (page.locator(".email-title")).toHaveText(" order summary ");
});

//code by rahul shetty academy

test('@Webst Client App login', async ({ page }) => {

const email = "anshika@gmail.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill("Iamking@000");
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles); 
   const count = await products.count();
   for (let i = 0; i < count; ++i) {
      if (await products.nth(i).locator("b").textContent() === productName) {
         //add to cart
         await products.nth(i).locator("text= Add To Cart").click();
         break;
      }
   }
 
   await page.locator("[routerlink*='cart']").click();
   //await page.pause();
 
   await page.locator("div li").first().waitFor();
   const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   expect(bool).toBeTruthy();
   await page.locator("text=Checkout").click();
 
   await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });
   const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();
   const optionsCount = await dropdown.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) {
      const text = await dropdown.locator("button").nth(i).textContent();
      if (text === " India") {
         await dropdown.locator("button").nth(i).click();
         break;
      }
   }
 
   expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
   await page.locator(".action__submit").click();
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderId);
 
   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
 
});