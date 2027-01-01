const { test, expect } = require('@playwright/test');
const {customFixtureData} = require('../Util/CustomFixtureTestData');
const { text } = require('node:stream/consumers');
const { POManager}  = require('../PageObject/POManager');
const orderDataorderTestData =JSON.parse(JSON.stringify(require('../Util/PlaceAnOrderTestData.json')));

//for(const data of orderTestData){
// test(`E2E Order Placement Using POM for ${data.productName}`, async ({ browser }) => {
//     const context = await browser.newContext();
//     const page = await context.newPage();
//     const poManager = new POManager(page);
//     const loginAssesmentfilePage = poManager.getLoginAssesmentfilePage();
//     const dashboardPage = poManager.getDashboardPage();
//     const checkoutPage = poManager.getCheckoutPage();
//     const orderConfirmationPage = poManager.getOrderConfirmationPage();
//     await loginAssesmentfilePage.goto();
//     await loginAssesmentfilePage.loginPage(data.userName, data.password);
//     await dashboardPage.addProductToCart(data.productName);
//     await checkoutPage.placeAnOrder();
//     await orderConfirmationPage.orderCreated();
// });
// }

// customFixtureData('E2E Order Placement Using POM', async ({ browser, orderData }) => {
//     const context = await browser.newContext();
//     const page = await context.newPage();
//     const poManager = new POManager(page);
//     const loginAssesmentfilePage = poManager.getLoginAssesmentfilePage();
//     const dashboardPage = poManager.getDashboardPage();
//     const checkoutPage = poManager.getCheckoutPage();
//     const orderConfirmationPage = poManager.getOrderConfirmationPage();
//     await loginAssesmentfilePage.goto();
//     await loginAssesmentfilePage.loginPage(orderData.userName, orderData.password);
//     await dashboardPage.addProductToCart(orderData.productName);
//     });
