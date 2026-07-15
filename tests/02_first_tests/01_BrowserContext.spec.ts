import {test,expect} from '@playwright/test';

test("Test BrowserContext",async({browser})=>{
    const context1 = await browser.newContext();

    const page = await context1.newPage();
    await page.goto(" https://app.thetestingacademy.com/playwright/ttacart/");



     const context2 = await browser.newContext();

    const page2 = await context2.newPage();
    await page2.goto(" https://tta-bank-digital-973242068062.us-west1.run.app/");

    page2.close();
    page.close();

    context1.close();
    context2.close();

    browser.close();
    



});