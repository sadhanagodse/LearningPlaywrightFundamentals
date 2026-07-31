import { test,expect, Locator} from '@playwright/test';

test("Web Multi Select box", async({page})=>{

    await page.goto ('https://www.flipkart.com/search');
   // await page.pause();

    await page.locator('[type=text]').fill('MACMini',{timeout:5000});
    await page.keyboard.press('Enter');
    await page.waitForTimeout(5000);
     
   // const svgelement : Locator = page.locator('svg')
   // svgelement.first().click();
   // await page.waitForTimeout(5000);

    //let searchResElements : Locator =  page.locator('[data-tkid$=SEARCH]')
    let searchResElements : Locator =  page.locator('//div[contains(@data-tkid,".SEARCH")]');
    let elementcount = await searchResElements.count();

    console.log("Total items found : " , elementcount);

    let priceonly : number [] = [] ;

    for (let i=0; i<=(elementcount-1);i++){

        // To get the Price
        //div[contains(@data-tkid,'SEARCH')]/child::a[3]/child::div[1]/div
       let price : string = await page.locator('//div[contains(@data-tkid,".SEARCH")]/a[3]/div[1]/div[1]').nth(i).innerText();
     
       if (price.includes("Price: Not Available"))
        {
          continue ;
        };

       //let priceonly : number [] = [ Number(price.substring(1,(price.length)).replace(/,/g, ''))];
      // priceonly  = [ Number(price.substring(1,(price.length)).replace(/,/g, ''))]; 
       priceonly.push(Number(price.substring(1).replace(/,/g, '')));
    }

       let Lowestprice   =  [...priceonly].sort((a, b) => a - b); 
       console.log ("Sorted" , Lowestprice);
       console.log("Lowest price : " ,Lowestprice[0]);

   
});