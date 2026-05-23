/*
	
Assignment - 1

1. Launch application using url (https://parabank.parasoft.com/parabank/index.htm)
2.verify application logo is displayed
3.Verify application caption displayed as "Experience the difference"
4.Enter invalid username
5.Enter empty Password
6.Click on login button
7.Verify the error message "Please enter a username and password."
8.Click on admin page link
9.select the option "soap" from dba mode radio button
10.Scroll to element dropdown
11.Select the option web service from the dropdown
12.click on submit button
13.verify submission is successful by validating success message
14.Click on services page link
15.wait for service page
16.Scroll down till bookstore services table
17.get total rows of books store services table
18.get total columns of books store services table
19.Print table data (row wise and column wise data)*/

import {test, expect} from '@playwright/test'

test ('Launch and verify parasoft app', async({page})=>{

    //1. launch the app 
    await page.goto("https://parabank.parasoft.com/parabank/index.htm")

    // 2. verify app logo is displayed 
    const logo= page.getByRole('img',{name:'ParaBank'})
    await expect(logo).toBeVisible();

    //3. Verify caption displayed as "Experience the difference"
    await expect(page.getByText("Experience the difference")).toBeVisible();

    // 4. Enter invalid username -- use css

    await page.locator('input[name="username"]').fill("Abhay")

    // 5.Enter empty Password
    
    await page.locator('input[name="password"]').fill("")  

    // 6.Click on login button

    await page.getByRole('button',{name:"Log In"}).click()

    // 7.Verify the error message "Please enter a username and password."

    await expect(page.getByText("Please enter a username and password.")).toBeVisible()

    // 8.Click on admin page link:- Lets click on admin page link after this 

    await page.getByRole('link',{name:'Admin Page'}).click()

    // 9.select the option "soap" from dba mode radio button:- lets use css locator bcz this element has id attribute 

    await page.locator('input#accessMode1').click()

    // 10.Scroll to element dropdown
    
    const LoanProviderDropdown= await page.locator('select#loanProvider')
    await LoanProviderDropdown.scrollIntoViewIfNeeded();

    // 11.Select the option web service from the dropdown

    LoanProviderDropdown.selectOption('Web Service')

    // 12.click on submit button

    await page.getByRole('button',{name:'submit'}).click()

    // 13.verify submission is successful by validating success message
    const actualmsg= await page.locator('//div[@id="rightPanel"]//p//b').textContent()
    const expectedmsg= "Settings saved successfully."
    expect(actualmsg).toBe(expectedmsg)
    

    // 14.Click on services page link==> we will use indexing because we have duplicate services link

    // we can user child , parent and ancestor
    // page.locator("//ul[@class='leftMenu']/child::li/a[text()='Services']")

    await page.locator('(//a[text()="Services"])[1]').click()

    // 15.wait for service page

    const booktable= await page.getByText('Bookstore services:')
    expect (booktable).toBeVisible()

    // 16.Scroll down till bookstore services table
 
    await page.getByText('Bookstore services:').scrollIntoViewIfNeeded();

    // 17.get total rows of books store services table

    const rows= page.locator('//span[text()="Bookstore services:"]/following-sibling::table[1]//tr')
    const rowcount= await rows.count()
    console.log("row count is: ",rowcount );

   //  18.get total columns of books store services table

    const columns= page.locator('//span[text()="Bookstore services:"]/following-sibling::table[1]//tr[1]//td')
    const columnCount= await columns.count();
    console.log("Column count is: ",columnCount );

    // 19.Print table data (row wise and column wise data)*/
   
    for (let r:number=1; r<=rowcount; r++)
    {
        for (let c:number=1; c<=columnCount; c++)
        {

            const cell= page.locator(`//span[text()="Bookstore services:"]/following-sibling::table[1]//tr[${r}]//td[${c}]`)
            console.log(`Row ${r} Column ${c} value is: `,await cell.textContent())
            
        }
    }

    



})