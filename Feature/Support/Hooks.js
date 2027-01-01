const { chromium } = require('@playwright/test');
const { Before, After, BeforeStep, AfterStep, Status } = require('@cucumber/cucumber');
const { POManager } = require('../../PageObject/POManager');

Before(async function () {
    this.browser = await chromium.launch({ headless: false });
    const context = await this.browser.newContext();
    this.page = await context.newPage();
    this.poManager = new POManager(this.page);
});

After(async function () {
    console.log("Closing the browser...");
    if(this.browser){
        await this.browser.close();
    }
});

BeforeStep( function () {
  
});

AfterStep(async function ({ result }) {
  
  if (result.status === Status.FAILED) {
    await this.page.screenshot({ path: 'failed-step.png' });
  }
});