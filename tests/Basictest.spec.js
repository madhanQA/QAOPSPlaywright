const {test, expect} = require('@playwright/test');
const {devices} = require('@playwright/test');
test('browser context test', async ({browser}) => 
{
const context = await browser.newContext();
const page = await context.newPage();
const dropdown = page.locator("select.form-control");
const radioButtons = page.locator(".radiotextsty");
const checkbox = page.locator("#terms");
const documentLink = page.locator("[href*='documents-request']");
await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
console.log(await page.title());
await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
await page.locator("#username").fill('rahulshettyacademy');
await page.locator("#password").fill('learning');
await page.locator("input[type='submit']").click();
console.log(await page.locator("[style*='block']").textContent());
await expect(page.locator("[style*='block']")).toContainText('Old password');
await dropdown.selectOption('consult');
await radioButtons.last().click();
await page.locator("#okayBtn").click();
await expect(radioButtons.last()).toBeChecked();
console.log(await radioButtons.last().isChecked());
await checkbox.click();
await page.screenshot({path: 'screenshot.png'});
await expect(page.locator("#terms")).toBeChecked();
await page.locator("#terms").screenshot({path: 'checkbox.png'});
await checkbox.uncheck();
await expect(checkbox).not.toBeChecked();
await expect(documentLink).toHaveAttribute("class", "blinkingText");

//await page.pause();
});

test('page context test', async ({page})=>
{
    await page.goto('https://google.com');
    console.log(await page.title());
    await expect(page).toHaveTitle('Google');
});

test('product validation', async ({page})=>
{
    await page.goto('https://demowebshop.tricentis.com');
    console.log(await page.locator(".item-box a").first().textContent());
    console.log(await page.locator(".item-box a").nth(2).textContent());
});

test('new window test', async ({browser})=>
{
    const context = await browser.newContext();
const page = await context.newPage();
const documentLink = page.locator("[href*='documents-request']");
await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
const [newPage1] = await Promise.all([
    context.waitForEvent('page'),
    documentLink.click(),
])
const text = await newPage1.locator(".red").textContent();
const arrayText = text.split("@");
const domain = arrayText[1].split(" ")[0];
//console.log(await domain);
await page.locator("#username").fill(domain);
console.log(await page.locator("#username").inputValue());
await page.pause();
})
test('Visual test', async({page})=>{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    expect(await page.screenshot()).toMatchSnapshot('PP-win32.png');
})