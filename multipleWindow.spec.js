const {test}=require('@playwright/test') ;
test("Multiple window test", async({page,context})=>
{
await page.goto("https://selenium.qabible.in/window-popup.php")// navigating to the url
const popup=context.waitForEvent('page')// to wait for the new page to open after clicking the button. Popup event is going to happen
await page.locator('//a[@title="Follow @obsqurazone on Facebook"]').click()  // xpath syntax tagname[@attribute='value'] to locate the like button using xpath locator.
await page.pause()
const popup1=await popup//
await page.waitForLoadState()//to hold the popup..this will makesure that popup will not close
await popup1.fill('//span[text()="Email address or phone number"]','abc@gmail.com')//to enter data in popup fill(locator,value)
await page.waitForTimeout(5000)

});
