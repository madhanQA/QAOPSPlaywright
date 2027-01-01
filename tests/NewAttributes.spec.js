const {test, expect} = require('@playwright/test');

test('new attributes test', async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/angularpractice');
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").click();
    await page.getByLabel("Gender").selectOption("Male");
    await page.getByPlaceholder("Password").fill("Password");
    await page.getByRole("button", {name: "Submit"}).click();
    const bool = await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    expect(bool).toBeTruthy();
    await page.getByRole("link", {name: "Shop"}).click();
    await page.locator("app-card").filter({hasText: "Samsung Note 8"}).getByRole("button").click();
})

test("Frame test scenarios", async({page})=>
    {
        await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
        //await page.goto("https://google.com");
        //await page.goBack();
        //await page.goForward();
        await expect(page.locator("#displayed-text")).toBeVisible();
        await page.locator("#hide-textbox").click();
        await expect(page.locator("#displayed-text")).toBeHidden();
        await page.locator("#mousehover").hover();
        await page.locator("#confirmbtn").click();
        page.on('dialog', dialog => dialog.accept);
        const framePage = page.frameLocator("#courses-iframe");
        await framePage.locator("li a[href*='lifetime-access']:visible").click();
        const textCheck = await framePage.locator(".text h2").textContent();
        console.log(textCheck.split(" ")[1]);
    })