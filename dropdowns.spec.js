const{test,expect}=require("@playwright/test")

//Dropdown
test('dropdowns',async({page})=>
    {

    await page.goto("https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")
    const drop=page.locator('//select[@id="dropdowm-menu-1"]')
    const number=page.locator('//select[@id="dropdowm-menu-1"]/option')
    await page.pause()
    await drop.selectOption({index:1}); //here it selects 2nd dropdown value as index starts from 0
    await page.pause()
    await drop.selectOption({value:'python'})
    await page.pause()
    await drop.selectOption({label:'SQL'})
    await page.pause()
    await expect(number).toHaveCount(4) // we can use toHaveValue()
    await page.pause()



});

//Checkbox
test('checkbox',async({page})=>
{
await page.goto("https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")
const check=page.locator('//input[@value="option-1"]')
//const num=page.locator('//div[@id="checkboxes"]')
check.click()
await page.pause()
console.log(await check.isChecked())
await page.pause()
await expect(check).toBeChecked()//assertion
await page.pause()
});

//Radiobutton
test('radiobutton', async({page})=>{
await page.goto("https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")
const radio=page.locator('//input[@value="green"]')
await radio.click()
await page.pause()
await expect(radio).toBeEnabled('green')
await page.pause()


} );
