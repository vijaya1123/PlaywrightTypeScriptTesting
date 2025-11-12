
const {test} = require('@playwright/test');


test('Section_02_RS_UI_Tests - My second Playwright Test - No Browser Context, Direct use Fixture: page', async ({page} )=> {

    //Step-1: Go to the application
    // await page.goto("https://www.rahulshettyacademy.com/loginpagePractise/");
    await page.goto("https://www.google.com/");
});
