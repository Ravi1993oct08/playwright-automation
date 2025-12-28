import{test,expect}from'@playwright/test';

test("User Text Box Elements",async({page})=>{

    await page.goto('');
    expect(page).toHaveTitle('DEMOQA');
    console.log(await page.title());
    
})