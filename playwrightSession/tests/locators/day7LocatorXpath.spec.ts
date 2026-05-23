// X path==> its all about locating webelement bby using xml path expression

// absolute x path=> it start with /
// Relative x path=> it start with //

// syntax 1: tagname[@attribute='value']
// syntax 2: tagname[text()='value']
// // syntax 2: tagname[text()='value']


import {test, expect} from '@playwright/test'

test ('x path', async({page})=>{

    await page.goto("https://parabank.parasoft.com/parabank/index.htm;jsessionid=3BD79573889F62BD1C7D0E0AE989222A")

    // locate using x path
    await page.locator('//img[@class="logo"]').click();

    // locate using x path by text 

    await page.locator('//a[text()="Admin Page"]').click();

    // x path using contains method

    await page.locator('//a[contains(text(),"Withdraw")]')

    // one more example
    
    await page.locator('//img[contains(@class,"logo")]')

    // x path using starts-with method

    await page.locator('//img[starts-with(@src,"images/cle")]') 


})