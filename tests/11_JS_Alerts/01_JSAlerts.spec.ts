import { test,expect} from '@playwright/test';

test("Verify Alerts", async({page})=>{


    await page.goto ("https://the-internet.herokuapp.com/javascript_alerts");
   await page.pause();

    await page.getByRole('button', { name: "Click for JS Alert" }).click();
    await page.getByText('Click for JS Alert').click();

    await page.locator('//button[text()="Click for JS Alert"]').click();
    await page.locator('button', { hasText: 'Click for JS Alert' }).click();


    await page.getByRole('button', {name:'Click for JS Prompt'}).click();
    await page.pause();

    page.once('dialog', async dialog =>{

        expect(dialog.type()).toBe('prompt');
        expect(dialog.defaultValue()).toBe('');
        await dialog.accept("Hello World");
      

     });

});   