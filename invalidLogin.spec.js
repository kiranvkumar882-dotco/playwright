const{test}=require('@playwright/test')
const dataset=require('../utils/parameterisedData.json')
test.beforeEach(async ({page})=>{
    await page.goto('https://www.saucedemo.com')

});
for(const data of dataset){


test(`@web Invaliduser for ${data.username},${data.password}`,async({page})=>{ //$ means to fetch multiple data from the looped data set: value
//@web - tagging web related tc's: in terminal npx playwright test --grep "web" to run tc's with tag @web
await page.locator('#user-name').fill(data.username)
await page.pause()
await page.locator('#password').fill(data.password)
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
}