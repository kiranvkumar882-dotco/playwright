const{test,expect}=require('@playwright/test')
test('E2E',async({page})=>{
await page.goto('https://www.saucedemo.com')
await page.locator('#user-name').fill('standard_user')
await page.locator('#password').fill('secret_sauce')
await page.locator('#login-button').click()
await page.pause()
await page.locator('#add-to-cart-sauce-labs-backpack').click()
await page.locator('xpath=//a[@class="shopping_cart_link"]').click()
await page.pause()
await page.locator('xpath=//button[@class="btn btn_action btn_medium checkout_button "]').click()
await page.pause()
await page.locator('#first-name').fill('Kiran')
await page.pause()
await page.locator('#last-name').fill('VK')
await page.pause()
await page.locator('#postal-code').fill('695011')
await page.pause()
await page.locator('#continue').click()
await page.pause()
await page.locator('#finish').click()
expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html')
await page.pause()
await page.locator('#back-to-products').click()




});