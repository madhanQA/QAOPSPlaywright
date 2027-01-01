const { expect } = require('@playwright/test');
const { Given, When, Then, After } = require('@cucumber/cucumber');
const { POManager}  = require('../../PageObject/POManager');
const { LoginAssesmentfilePage } = require('../../PageObject/LoginAssesmentfilePage');
const { DashboardPage } = require('../../PageObject/DashboardPage');
const { OrderConfirmationPage } = require('../../PageObject/OrderConfirmationPage');

Given('Successfully logged in to the E-commerce site with {string} and {string}', {timeout: 600*1000} , async function (username, password) {
  const loginAssesmentfilePage = this.poManager.getLoginAssesmentfilePage();
  await loginAssesmentfilePage.goto();
  await loginAssesmentfilePage.loginPage(username, password);
});

When('Add a {string} to the shopping cart', async function (productname) {
  const dashboardPage = this.poManager.getDashboardPage();
  await dashboardPage.addProductToCart(productname);
});

When('Enter shipping details with CVV, Name and country {string}, {string}, {string}', async function (cvv, name, country) {
  const checkoutPage = this.poManager.getCheckoutPage();
  await checkoutPage.placeAnOrder(cvv, name, country);
});

Then('Place the order', async function () {
  const orderConfirmationPage = this.poManager.getOrderConfirmationPage();
  await orderConfirmationPage.orderCreated();
});

Given('Navigate to the E-commerce2 site with invalid credentials {string} and {string}', async function (username, password) {
 await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
 console.log(await this.page.title());
 await expect(this.page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
 await this.page.locator("#username").fill(username);
 await this.page.locator("#password").fill(password);
 await this.page.locator("input[type='submit']").click();
});

Then('Verify the error message for invalid login', async function () {
  console.log(await this.page.locator("[style*='block']").textContent());
  await expect(this.page.locator("[style*='block']")).toContainText('Old password');
});

