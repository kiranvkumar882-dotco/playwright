const { test,expect } = require("@playwright/test")
test('locators', async({page})=>
{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")
    const msg=page.locator('#single-input-field')
    page.locator('.form-control')
    await msg.type("hello world")
    await msg.fill("hello wooo")
    await page.locator('//button[@id="button-one"]').click()
    page.getByRole('button',{
        name:'Get Total'
    }).click()
    page.getByText('Get Total')
    page.locator('.form-control').first()
    page.locator('.form-control').nth(3)
    page.locator('.form-control').last()
    page.waitForLoadState('networkidle')
    page.locator('#single-input-field')

}

);
