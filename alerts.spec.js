const{test,expect}=require('@playwright/test')
test('alerts',async({page})=>{

    await page.goto('https://selenium.qabible.in/javascript-alert.php')

    page.on('dialog', async dialog => { //syntax: page.on('title',async title =>{}))...this means there will be an alert appearing and this should be the order..first alert code then clicling alert button
    expect(dialog.message()).toBe('I am a Javascript alert boxs!'); //alert message..checks the expected alert msg
    //await page.pause()
    await dialog.accept();//to click on the ok button on the alert bbox
  });

await page.locator('xpath=//button[@class="btn btn-success"]').click();//alert box trigering point...by clicking on this the pop up willl appear
await page.pause()

});