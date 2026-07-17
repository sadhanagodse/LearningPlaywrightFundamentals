import{test,expect} from '@playwright/test';
import * as allure from "allure-js-commons";


test("Login to Katalon Demo", async({page})=>{
    await page.goto("https://katalon-demo-cura.herokuapp.com/");


    //*** / Make Appointment   ***//
    // XPATH - let makeappntBtn = page.locator("//a[contains(@id,'btn-make-appointment')]");
    let Btnmakeappnt = page.locator("//a[@id='btn-make-appointment']");
    await Btnmakeappnt.click();

  
    //***  */ Login Page * *** //
    //CSS  - User name
    let txtUserName = page.locator("input[id='txt-username']");
    await txtUserName.fill("John Doe");

    //ID - Password
    let txtPassword = page.locator("#txt-password");
    await txtPassword.fill("ThisIsNotAPassword");

    // Submit button  -- XPATH Functions
    //button[contains(@type,'submit')]
    let BtnSubmit = page.locator("//button[text()='Login']");
    await BtnSubmit.click();

    //** Make Appointment*/
    //Drop down - Facility Select
    let cmbFacilitySelect = page.locator("//select['@id=combo_facility']");
    await cmbFacilitySelect.selectOption("Hongkong CURA Healthcare Center");

    // Check box - check
    let chkboxHospital = page.locator("//input[@name='hospital_readmission']");
    await chkboxHospital.check();

    //Visit Date
    await page.locator("//input[@name='visit_date']").fill("30/07/2026");

    // Book Appointment button click
    await page.locator("#btn-book-appointment").click();
    
});