const{test,expect}=require('@playwright/test');
const dataset=require('../utils/credentialsData.json')//..means to come out of test folder and to import test data from credentialsData inside utils folder

test.beforeEach(async ({page})=>{
    await page.goto('https://www.saucedemo.com')

});

test('@web login',async({page})=>{
    await page.locator('#user-name').fill('standard_user')
    await page.pause()
    await page.locator('#password').fill('secret_sauce')
    await page.pause()
    await page.locator('#login-button').click()
    await page.pause()
    expect(page).toHaveTitle('Swag Labs') //assertion
   //expect(page).toHaveURL('https://www.saucedemo.com/')-->assertion


});
test('invalid login',async({page})=>{
await page.locator('#user-name').fill('standard_user1')
await page.pause()
await page.locator('#password').fill('secret_sauce1')
await page.pause()
await page.locator('#login-button').click()
await page.pause()
const error=await page.locator('xpath=//h3[@data-test="error"]')
const errorMsg=await error.innerText()
console.log(errorMsg)
//await page.locator('xpath=//div[@class="error-message-container error"]').screenshot({path:'error.png'})
//await page.screenshot({path:'error1.png'})
await page.locator('.error-message-container.error').screenshot({path:'locator_screenshot.png'})//to take screenshot of specific element
await page.screenshot({path: 'screenshot.png'})//to take ss of the whole page

});

test.only('adding item',async({page})=>{
const usernameValue=dataset.username
const passwordValue=dataset.password
await page.locator('#user-name').fill(usernameValue)
await page.pause()
await page.locator('#password').fill(passwordValue)
await page.pause()
await page.locator('#login-button').click()  
await page.pause()
await page.locator('xpath=//img[@alt="Sauce Labs Backpack"]').click()
await page.pause()
await page.locator('#add-to-cart').click()
await page.pause()
await page.locator('xpath=//div[@id="shopping_cart_container"]').click()
await page.pause()
await page.locator('#checkout').click()
await page.pause()

});