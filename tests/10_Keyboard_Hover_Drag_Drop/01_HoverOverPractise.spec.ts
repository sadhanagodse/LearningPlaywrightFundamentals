// Hover over the Add On and Find All menu optins and click on the 'wifi'
//https://app.thetestingacademy.com/playwright/widgets/hover-menu


import { test,expect} from '@playwright/test';

test("Verify Hover Menu selection", async({page})=>{

    const menuItemSelect : string = "Wi-Fi";

    await page.goto ("https://app.thetestingacademy.com/playwright/widgets/hover-menu");
   // await page.pause();

    await page.getByTestId('nav-add-ons').hover();
    const menuItemList :string =  await page. getByRole('menu', { name: 'Add-ons submenu' }).innerText();
    console.log(menuItemList);
 
    expect(menuItemList).toContain(menuItemSelect);
     
    await page.getByTestId('test-id-Wifi').click();

      const menuselectverifytext : string = await page.locator(".submission-output").innerText();
      console.log("verify selection by capturing the submission output text")
      console.log(menuselectverifytext);
});