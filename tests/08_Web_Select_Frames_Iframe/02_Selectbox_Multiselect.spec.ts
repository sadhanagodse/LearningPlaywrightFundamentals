import { test,expect} from '@playwright/test';

test("Web Multi Select box", async({page})=>{

    await page.goto ("https://app.thetestingacademy.com/playwright/tables/select-boxes");
    await page.pause();

   await page.locator('#rs-multi').click();
   await page.getByText('Pytest',{exact:true}).click();
   await page.getByText('Cucumber',{exact:true}).click();
   await page.keyboard.press('Escape');


   await page.locator("#rs-async").click();
   await page.getByTestId('rs-async-input').fill('Pune');
   await page.getByRole('option',{name:'Pune'}).click();


   /*
    await page.locator("#rs-async").click();
    await page.getByTestId('rs-async-input').fill('pun');
    await expect(page.getByTestId('rs-async-menu')).toContainText('Pune');
    await page.getByRole('option', { name: 'Pune' }).click();
    await page.pause();

    */


    

   
});