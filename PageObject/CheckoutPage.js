const { expect } = require('@playwright/test');
class CheckoutPage {
    constructor(page)
{
    this.page = page;
    this.checkOut = page.locator("text=Checkout");
    this.cvv = page.locator("div input").nth(1);
    this.name = page.locator("div input").nth(2);
    this.dropdown = page.locator("[placeholder*='Country']");
    this.actionSubmit = page.locator(".action__submit");

}
    async placeAnOrder()
{
    await this.checkOut.click();
    await this.cvv.fill("012");
    await this.name.fill("Kamal");
    await this.dropdown.pressSequentially('India', { delay: 150 });
    const countValues = this.page.locator(".ta-results");
    await countValues.waitFor();
    const country = await countValues.locator("button").count();
    for (let i = 0; i < country; ++i) {
        const text = await countValues.locator("button").nth(i).textContent();
        if (text === " India") {
            await countValues.locator("button").nth(i).click();
            break;
        }
    }
    const emailId = await this.page.locator(".user__name [type=text]").first().textContent();
    await expect(this.page.locator(".user__name [type=text]").first()).toHaveText(emailId);
    await this.actionSubmit.click();
}}
module.exports = { CheckoutPage };