import { test,Page,expect,Locator } from "@playwright/test";

const URL = 'https://simplemaps.com/svg/country/in';

test.describe("Advance SVG - Map", ()=>{
    test.beforeEach("Open Start URL" , async({page})=> {
        console.log(`Running ${test.info().title}`);
        await page.goto (URL);
       
    });

    test("Identify on the Map and click on State", async({page})=>{

        const data = {
            INAN: "Andaman and Nicobar",
            INAP: "Andhra Pradesh",
            INAR: "Arunachal Pradesh",
            INAS: "Assam",
            INBR: "Bihar",
            INCH: "Chandigarh",
            INCT: "Chhattisgarh",
            INDH: "Dādra and Nagar Haveli and Damān and Diu",
            INDL: "Delhi",
            INGA: "Goa",
            INGJ: "Gujarat",
            INHP: "Himachal Pradesh",
            INHR: "Haryana",
            INJH: "Jharkhand",
            INJK: "Jammu and Kashmir",
            INKA: "Karnataka",
            INKL: "Kerala",
            INLA: "Ladakh",
            INLD: "Lakshadweep",
            INMH: "Maharashtra",
            INML: "Meghalaya",
            INMN: "Manipur",
            INMP: "Madhya Pradesh",
            INMZ: "Mizoram",
            INNL: "Nagaland",
            INOR: "Orissa",
            INPB: "Punjab",
            INPY: "Puducherry",
            INRJ: "Rajasthan",
            INSK: "Sikkim",
            INTG: "Telangana",
            INTN: "Tamil Nadu",
            INTR: "Tripura",
            INUP: "Uttar Pradesh",
            INUT: "Uttaranchal",
            INWB: "West Bengal",
        };

        console.log(data.INSK.valueOf());

        const allstates : Locator[] = await page.locator("//*[name()='path' and contains(@class, 'sm_state')]").all();
        for(const state of allstates){
            const getclass = await state.getAttribute("class");
            if (getclass?.includes("INSK")){
                await state.click();
                // await page.pause();
                 break;
            }
        }

    });

});