const { test, expect} = require('@playwright/test')

//Perform visual testing. Expected pic & actual differ
//if we test with dynamic site (means regular changes) visual testing will fail
//visual testing is done on static websites
test.only("visual", async({page})=>{
    await page.goto("https://www.rediff.com/")
    //await page.goto("https://selenium.qabible.in/")
    //threshold: 0.2 means up to 20% pixel difference is allowed (usually you use something small like 0.01)
    expect(await page.screenshot()) .toMatchSnapshot('obsqura.png1',{ threshold: 0.2 })
});