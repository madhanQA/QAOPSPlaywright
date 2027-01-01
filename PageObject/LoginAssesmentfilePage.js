const { expect } = require('@playwright/test');

class LoginAssesmentfilePage {
    constructor(page) {
        this.page = page;
        this.userEmail = page.locator("#userEmail");
        this.userPassword = page.locator("#userPassword");
        this.loginButton = page.locator("[name='login']");

    }
    async loginPage(userEmail, userPassword) {
        await this.userEmail.fill(userEmail);
        await this.userPassword.fill(userPassword);
        await this.loginButton.click();
        await this.page.locator(".card-body b").last().waitFor();
        console.log(await this.page.locator(".card-body b").allTextContents());
    }
    async goto() {
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
        console.log(await this.page.title());
        await expect(this.page).toHaveTitle('Let\'s Shop');
    }
}
module.exports = { LoginAssesmentfilePage };