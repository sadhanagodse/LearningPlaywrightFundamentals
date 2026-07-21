import { test,expect} from '@playwright/test';

test("Identify Employee Teminated Status", async({page})=>{

    await page.goto ("https://awesomeqa.com/hr/web/index.php/auth/login");
    await page.pause();

    // Enter UserName 
    await page.locator('input[name="username"]').fill("admin");

    //Password
    await page.locator('input[name="password"]').fill("Awesomeqa@4321");

    //login
    await page.locator('button[type ="submit"]').click();

    
    await page.locator('i[class="oxd-icon bi-caret-up-fill"]').click();
    await page.waitForTimeout(5000);


    // Get total rows
    //const getrow = page.locator('div[class="oxd-table-card --mobile"][role="row"]');
   const getrow = page.locator('div[role="row"]');
  
    const totrows= await getrow.count();
    console.log ("Total Rows " + totrows);

   for(let i= 1 ; i <= (totrows-1);i++){
  
       const rowdata = await getrow.nth(i).innerText();
         
       if (rowdata.includes("Terminated")){

                    console.log(`Row ${i}:`, rowdata);
                   
                   await page.locator('i[class="oxd-icon bi-trash"]').nth(i).hover();
                   await page.locator('i[class="oxd-icon bi-trash"]').nth(i).click();
                   await page.waitForTimeout(5000);
                    break;
        }
    
    
    }

    
});