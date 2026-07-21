import { test,expect} from '@playwright/test';

test("Multiple Element - Student Login", async({page})=>{

    await page.goto ("https://app.thetestingacademy.com/playwright/multiple_element_filter?");

    //email
    const EmailInput:string = "Sadhana0406@gmail.com";
    await page.getByRole("textbox",{name : "email"}).fill(EmailInput);
    //await page.locator('#email').fill(EmailInput);

    //password
    const PasswordInput:string = "XYZ_123";
    await page.getByRole("textbox",{name : "password"}).fill(PasswordInput);
    //await page.locator('#password').fill(PasswordInput);

    //Remember checkbox
    await page.locator('input[name="remember"]').check();

    //Button - 
     await page.locator('button[class="login-btn"]').click();

     //Capture New URL
     const pageNewURL:string = decodeURIComponent(page.url());
     console.log(pageNewURL);

    
     let startpos = pageNewURL.indexOf("?");
     let endpos = pageNewURL.indexOf("password");

     let Email = decodeURIComponent(pageNewURL.substring(startpos,endpos));
     console.log(Email);

             if (Email.includes(EmailInput)){
                console.log("Email Validated");
        }

  /// Using expect -- for Validation
    expect(pageNewURL).toContain(EmailInput);
    expect(pageNewURL).toContain(PasswordInput);
});
