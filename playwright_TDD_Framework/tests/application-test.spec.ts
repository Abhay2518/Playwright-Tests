import {test,expect,TestInfo} from '@playwright/test'
import { LoginPageSteps } from '../page-object/page-steps/loginpage-steps.ts'
import { HomepageSteps } from '../page-object/page-steps/homepage-steps.ts'
import { CookiesPageSteps } from '../page-object/page-steps/cookiespage-steps.ts'

import data from '../testdata/ui/data.json' with { type: 'json' };


// create variable for all steps pages so we can create object for it 

let loginpage:LoginPageSteps;
let homepage:HomepageSteps;
let cookiespage:CookiesPageSteps;

test.describe('UI Application Tests', () => {
   
    // initialize the page object before each test
    test.beforeEach(async ({ page }) => {

        loginpage = new LoginPageSteps(page);
        homepage = new HomepageSteps(page);
        cookiespage = new CookiesPageSteps(page);

        // launch app every time before each testcase
        await loginpage.launchtheApplication()


    });



    // testcase 1: verify cookies popup is displayed

    test('verify cookies popup',async()=>{
        await cookiespage.VerifyCookiesPageIsDisplayed();
    })

    // testcase 2: verify cookies popup content 

    test('verify cookies popup content', async ({}, testInfo: TestInfo) => {

        const testData = data["verify cookies popup content"];

        await cookiespage.verifyCookiesPopuptext(testData.content);

    }); 

    // testcase 3: verify logos displayed in cookies popup

    test ('verify logos displayed in cookies popup', async()=>{
        await cookiespage.VerifyCookiesPageIsDisplayed();
        await cookiespage.verifyLogos();
    })

    // testcase 4: verify selection buttons in the cookies page

    test('verify selection buttons in the cookies page',async ()=>{
        await cookiespage.VerifyCookiesPageIsDisplayed()
        await cookiespage.VerifycookiespageSelectionButtons();

    })

    // testcase 5: verify switch button in the cookies page
    test('verify switch buttons in the cookies page',async ()=>{

    await cookiespage.VerifyCookiesPageIsDisplayed();
    await cookiespage.VerifycookiespageSwitchButtons();

    })

    // testcase 6: Verify cookies popup getting closed after clicking on allow all button 

    test ('Verify cookies popup getting closed after clicking on allow all butto',async()=>{
        await cookiespage.VerifyCookiesPageIsDisplayed();
        await cookiespage.clickOnButtonByUserInput('allow all');
        await cookiespage.VerifyCookiesPopupIsClosed();
    })

    // testcase 7: verify login with valid credentials 

    test('verify login with valid credentials',async({}, testInfo: TestInfo)=>{
        const testData = data["verify login with valid credentials"];
        await loginpage.VerifyLoginPageisDisplayed();
        await cookiespage.clickOnAllowAllButton()
        await loginpage.enterUsernameAndPassword(testData.username,testData.password)
        await loginpage.clickLoginButton();
        await homepage.verifyHomepageIsDisplayed();

    })

    // testcase 8:verify login with Invalid credentials 

    test('verify login with Invalid credentials',async({}, testInfo: TestInfo)=>{
        const testData = data["verify login with Invalid credentials"];
        await loginpage.VerifyLoginPageisDisplayed();
        await cookiespage.clickOnAllowAllButton()
        await loginpage.enterUsernameAndPassword(testData.Invalidusername,testData.Invalidpassword)
        await loginpage.clickLoginButton();
        await loginpage.verifyErrorMessageOnInvalidCredentials();

    })

    // testcase 9: verify forgot password functionality

    test('verify forgot password functionality',async()=>{
        await cookiespage.VerifyCookiesPageIsDisplayed();
        await cookiespage.clickOnButtonByUserInput('allow all');
        await cookiespage.VerifyCookiesPopupIsClosed();
        await loginpage.VerifyLoginPageisDisplayed()
        await loginpage.ClickforgotLink()
        await loginpage.verifyLandedOnFogotPage();

    })




});