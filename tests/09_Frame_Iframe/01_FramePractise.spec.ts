import { test, expect, FrameLocator, Locator } from '@playwright/test';

test('Basic Web Test - Verify Page Title', async ({ page }) => {

    
    await page.goto('https://selectorshub.com/iframe-scenario/');
  //  await page.pause();

    let  frame1: FrameLocator = page.frameLocator('#pact1').first();

    let  frame2: FrameLocator = frame1.frameLocator('#pact2');
     let  frame3: FrameLocator = frame1.frameLocator('#pact3');


     await frame1.locator('#inp_val').fill('Frame1 - XYZ');

      await frame2.locator('#jex').fill('Frame2 - XYZ');
      await frame3.locator('#glaf').click();
      await frame3.locator('#glaf').fill('Frame3 - XYZ');

 

  





});   