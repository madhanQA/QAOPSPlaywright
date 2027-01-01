const {expect} = require('@playwright/test');
class OrderConfirmationPage{
    constructor(page){
        this.page = page;
        this.orderPage = page.getByRole("button", { name: /ORDERS/i }).first();        
    }
    async orderCreated()
    { 
    const orderId = (await this.page.locator(".em-spacer-1 .ng-star-inserted").innerText()).replace(/\|/g, "").trim();
    console.log(orderId);   
    await this.orderPage.click();
    const orderRow = this.page.locator("tbody tr").filter({ hasText: orderId });
    await expect(orderRow).toHaveCount(1);
    await orderRow.locator(".btn-primary").click();
    await expect(this.page.locator(".email-title")).toHaveText(" order summary ");
    }
}
module.exports = { OrderConfirmationPage };