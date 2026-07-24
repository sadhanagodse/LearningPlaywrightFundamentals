import { test,expect, Locator} from '@playwright/test';

test("Web Multi Select box", async({page})=>{

    await page.goto ('https://www.flipkart.com/search', {waitUntil:'domcontentloaded'});
   // await page.pause();

    await page.locator('[type=text]').fill('macmini');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(5000);
     
    const svgelement : Locator = page.locator('svg')
    svgelement.first().click();

    await page.waitForTimeout(5000);
    //let searchResElements : Locator =  page.locator('[data-tkid$=SEARCH]')
    let searchResElements : Locator =  page.locator('//div[contains(@data-tkid,".SEARCH")]');
    let elementcount = await searchResElements.count();

    console.log(elementcount);

    for (let i=0; i<=(elementcount-1);i++){
         // To get the Price
        //div[contains(@data-tkid,'SEARCH')]/child::a[3]/child::div[1]/div
       let price : string = await page.locator('//div[contains(@data-tkid,".SEARCH")]/a[3]/div[1]/div[1]').nth(i).innerText();
       let priceonly :String = price.substring(1,(price.length));

       console.log (price , ":" , priceonly)
    
    }

    await page.screenshot();

   

  



});