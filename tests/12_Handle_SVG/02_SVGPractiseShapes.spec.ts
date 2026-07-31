import { test,Page,expect,Locator } from "@playwright/test";

const URL = 'https://app.thetestingacademy.com/playwright/widgets/svg';

test.describe("SVG Practise - Shapes", ()=>{
    test.beforeEach("Open Start URL" , async({page})=> {
        console.log(`Running ${test.info().title}`);
        await page.goto (URL);
        await page.pause();
    });

    test("SVG Practise - Shapes", async({page})=>{
        // Click red circle
        
        await page.locator('#circle-red').click();
        // To verify if red circel is clicked
        const clicktext = await page.locator('#shapes-output').innerText();
        expect(clicktext).toContain('Red circle');


        // Click on each bar graph and print values suing getattribute()
        const allbarlocator : Locator[] = await page.getByRole("button", { name: /bar/ }).all();

        console.log(allbarlocator.length);
        
        for(const barlocator of allbarlocator ){
            await barlocator.click();
            console.log(await barlocator.getAttribute('data-quarter'));
            console.log(await barlocator.getAttribute('height'));
        }

        // Click on 4 star
        await page.getByRole("radio",{name:'4 stars'}).click();


    });
});