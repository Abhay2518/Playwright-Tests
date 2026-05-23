// Note- file may not run bcz we use diff locator from diff places


// CSS selector==> Its all about locating the element by using css properties of webelement
// syntaxes

// 1. tagname#id
//2. tagname.classnamevalue 
//3.tagname[attribute='value']
// there are types to use attribute and value to use for lengthy attribute value
//4.tagname[attribute*='value']==> * means contains 
//5.tagname[attribute^='value']==> ^ means starts-with 
//6.tagname[attribute$='value']==> $ means ends-with 
//7.tagname[attribute1='value1'][attribute2='value2']==> when we have multiple webelement with same attribute we can add more attribute to loacte 1 webelement

//-------------

// 8. Advanced CSS selector with relationship=> ancestor > parent > child


import{test, expect} from '@playwright/test'
test(' CSS selector syntax', async({page})=>{
 
    // launch the app
    await page.goto("https//www.google.com")   

    //1. tagname#id  ==> use tag name and id value to locate 

    await page.locator('textarea#APjFqb')   

    //2. tagname.classnamevalue  ==> use tagname and class value

    await page.locator('textarea.gLFyf')

    //3.tagname[attribute='value']==>  tagname with attribute and attribute value 
    
    await page.locator('textarea[title="Search"]')

    //4. tagname[attribute*='value']==> * means contains
    
    await page.locator('a[href*="howsearchworks/?fg=1"]')    // we added only half linktext still it located 

    //5.tagname[attribute^='value']==> ^ means starts-with 

    await page.locator('textarea[title^="Sea"]')    // we added only start text still it located 

    //6.tagname[attribute$='value']==> $ means ends-with 

    await page.locator('textarea[title$="arch"]]')    // we added only end text still it located 

    //7. tagname[attribute1='value1'][attribute2='value2']==> when we have multiple webelement with same attribute we can add more attribute to loacte 1 webelement

    await page.locator('textarea[title="Search"][aria-label="Search"]')


   
// 8. Advanced CSS selector with relationship=> ancestor > parent > child
// in this we will trace element from target element to upside to check its parent through the child elements

// ancestor: ul
//parent: li
// target: a[href="services.htm"]

// final css path==>   ul[class="leftmenu"]> li> a[href="services.htm"]

await page.goto("https://parabank.parasoft.com/parabank/index.htm;jsessionid=0D0AE153C15D0FB625318FC45DA2A360")
await page.locator('ul[class="leftmenu"]> li> a[href="services.htm"]')





})