const { expect } = require('@playwright/test');
class DashboardPage {
    constructor(page) {
        this.page = page;
        this.product = page.locator(".card-body");        
    }
    async addProductToCart(productName) {
        const productInCart = this.page.locator("h3:has-text('" + productName + "')");
        await this.page.locator(".card-body b").last().waitFor();
        const count = await this.product.count();
        for (let i = 0; i < count; i++) {
            const title = (await this.product.nth(i).locator("b").textContent())?.trim();

            if (title === productName) {
                await this.product.nth(i).locator("text=Add To Cart").click();
                break;
            }
        }
        await this.page.locator("[routerlink*='cart']").click();
        await this.page.locator("div li").first().waitFor();
        await productInCart.isVisible();
        expect(productInCart).toBeTruthy();
    }
}
module.exports = { DashboardPage };