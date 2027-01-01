const {test, expect, request} = require('@playwright/test');
const {APIUtilis} = require('../Util/APIUtilis');
const loginPayLoad = {userEmail: "madhan.dhanapandiyan.mdu@gmail.com", userPassword: "Welcome@123"};
const orderPayLoad = {"orders":[{"country":"Cuba","productOrderedId":"6960ea76c941646b7a8b3dd5"}]};
const fakeOrderPayload = {"data":[],"message":"No Orders"};
let response;

test.beforeAll(async()=>
   {
    const apiContext = await request.newContext();
    const aPIUtilis = new APIUtilis(apiContext, loginPayLoad);
    response = await aPIUtilis.createOrder(orderPayLoad);
   }
 )
test('Webst Client App login', async ({ page }) => {
   
    await page.addInitScript(value => {
      window.localStorage.setItem('token', value);
    }, response.token);
    await page.goto('https://rahulshettyacademy.com/client');
    console.log(await page.title());
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*", 
async route =>
{
    const response = page.request.fetch(route.request());
    let body = JSON.stringify(fakeOrderPayload);
    route.fulfill(
        {
            response,
            body,
        }
    )
});
await page.locator("button[routerlink*='myorders']").click();
await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
await expect(page.getByRole("button",{name: "Go Back to Shop"})).toBeVisible();
console.log(await page.locator(".mt-4").textContent());
})