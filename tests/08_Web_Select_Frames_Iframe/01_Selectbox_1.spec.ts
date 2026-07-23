import { test,expect} from '@playwright/test';

test("Web Select box", async({page})=>{

    await page.goto ("https://app.thetestingacademy.com/playwright/tables/select-boxes");
    await page.pause();

   await page.locator('#rs-single').click();
   await page.getByRole('option',{name:'WebdriverIO'}).selectText();


   
    

   
});