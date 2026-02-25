const {test, expect}=require('@playwright/test')
test('Browser Context Playwright Test', async ({browser})=>
{  
    //Browser is launched
    const context=await browser.newContext();
    //Get the new page created
    const page = await context.newPage();
  await page.goto("https://selenium.qabible.in/");
});

test.only('page playwright test',async({page})=>
  {
  await page.goto("https://selenium.qabible.in/") //navigating to url..most commonly used we dont need browser.newContext and newPage
  await expect(page).toHaveTitle("Obsqura Testing")
  console.log(await page.title())
});
