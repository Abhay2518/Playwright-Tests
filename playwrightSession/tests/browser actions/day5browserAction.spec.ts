/*
Below 3 things are done by {page} parameter itself if we dont use it we need to do manually

🧠 1. Browser

👉 Browser = whole application

Like Chrome / Edge / Firefox
Opens when tests start
Example: Google Chrome app

🧠 2. Browser Context

👉 Context = separate session inside browser

Like Incognito window
Each context has:
its own cookies 🍪
its own login session 🔐
Contexts are isolated
Example:
Chrome → 2 Incognito windows → 2 contexts

🧠 3. Page (Important Theory)

👉 Page = one tab inside a context

Each page = single tab
All actions happen here:
click
type
navigate
Context → multiple tabs → pages

*/

// lets take example of without {page} parameter 

import {test,expect,chromium} from '@playwright/test'

test('browser actions',async()=>
{
    // launch the chrome browser engine
    const browserEngine= await chromium.launch({channel:'chrome',headless:false})

    // within the browser engine, now launch the new browser context / incognito window

    const browserContext= await browserEngine.newContext();

    // within browser context now launch new page/ tab

    const page= await browserContext.newPage();

    await page.setViewportSize({width:1920,height:1080});

    await page.goto("https://www.facebook.com/");

    // VERIFY APPLICATION LAUNCH PROPERLY OR NOT 

    await expect(page).toHaveTitle("Facebook")

    // now launch new url within same page 

    await page.goto("https://playwright.dev/")

    // now lets go back to previous page (facebook) using back arrow 

    await page.goBack();

    // now lets go back to forward page (plauwright) using forward arrow 

    await page.goForward();

    // lets refresh the page

    await page.reload();

    // now launch new tab within the same browser

    const newpage= await browserContext.newPage();

    // lauch new app 

    await newpage.goto("https://www.selenium.dev/")

    // go back to previous tab 

    await page.bringToFront();

    // copy current url from browser and print

     let currentURL= page.url();
     console.log(currentURL)

     // close current page 

     await page.close()

     // close all page or tab 

     await browserEngine.close();
    

});
