import{test,expect} from '@playwright/test';
test('verify the select dropdown',async({page})=>{
    await page.goto("https://www.spicejet.com/");
    //await page.waitForLoadState("domcontentloaded");
    await page.getByTestId("to-testID-origin").click();
    await page.locator('[data-testid="to-testID-origin"] input').fill("De");
    await page.getByText("Delhi",{exact:true}).click();

});