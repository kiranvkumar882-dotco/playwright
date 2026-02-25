const{test,expect}=require('@playwright/test')
test('Frame Handling', async ({page})=>{ //third party data is injected to a web application using frames
   await page.goto('https://demoqa.com/frames');
    const framePage = page.frameLocator("#frame1");//framelocator has inbuilt await
    console.log(await framePage.locator("#sampleHeading").textContent());
    await page.pause();
});
test.only('Mouse Actions', async ({page}) =>{ //hovering
 await page.goto("https://selenium.qabible.in/index.php")
    await page.locator("//a[@id='others']").hover();
    await page.waitForTimeout(5000)
});