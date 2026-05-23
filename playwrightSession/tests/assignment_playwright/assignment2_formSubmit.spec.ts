/*	
Assignment - 2

1. Enter URL and Launch the application (https://demoqa.com/automation-practice-form)

2. Wait for Page-load

3. Enter First name and Last name

4. Enter Email

5. Select Gender (Male)

6. Enter mobile number

7.Select DOB (1-Feb-1991)

8.Search and Select Computer Science and English

9.Select Hobbies as Sports and Reading

10.Upload photo

11.Submit Details
*/

import {test, expect} from '@playwright/test'
import type {Page} from '@playwright/test';

test ('Submit form details on demoQA',async({page})=>{

    // 1. Enter URL and Launch the application (https://demoqa.com/automation-practice-form)

    await page.goto("https://demoqa.com/automation-practice-form")

    // 2. Wait for Page-load
   
    await page.waitForLoadState('load');

    // 3. Enter First name and Last name

    await page.getByPlaceholder('First Name').fill('Abhay');
    await page.getByPlaceholder('Last Name').fill('Mate');

    // 4. Enter Email

    await page.getByPlaceholder('name@example.com').fill('abhtest@gmail.com')

    // 5. Select Gender (Male)

   await page.locator("//input[@id='gender-radio-1']").click()

    // 6. Enter mobile number

    await page.getByPlaceholder('Mobile Number').fill('9658745214')

    // 7.Select DOB (1-Feb-1991)
 
    async function selectDOB(page:Page,date:string, month:string, year:string) 
    {
    
    // launch the calendar

    const calendar= await page.locator('input#dateOfBirthInput').click()

    // select the month

    const monthdropdown= await page.locator('select.react-datepicker__month-select')
    await monthdropdown.selectOption({label:month})
    
    // select year
    const yeardropdown= await page.locator('//select[@class="react-datepicker__year-select"]')
    await yeardropdown.selectOption({label:year})

    
    // select the date 

    const dateElement= await page.locator(`//div[text()="${date}" and contains(@aria-label,"${month}")]`);
    await dateElement.click()
    
    }
    await selectDOB(page,"1","February","1991")
      

    // Close datepicker 
    
    await page.keyboard.press('Escape');

    
    // 8. Search and Select Computer Science and English

   
    async function selectSubject(page:Page,subjects:string[]) {
   
    // locate subject input and click
    const subjectSearch= page.locator("div[class='subjects-auto-complete__input-container css-19bb58m']")
    await subjectSearch.click();
    
    // locate the subject input internal container
    
    const subjectInput= page.locator('input#subjectsInput')

    // select subjects

    for (let sub of subjects){
        // fill the subject

        await subjectInput.fill(sub)

        // press enter button

        await subjectInput.press('Enter') 

        await page.waitForTimeout(1000)
    }
}
await selectSubject(page, ["Computer Science", "English"]);

  
    // 9.Select Hobbies as Sports and Reading
    async function selectHobbies(page:Page,hobbies:string[]) {
        for (let f of hobbies)
        {
            const hobby= page.locator(`//label[text()="${f}"]/preceding-sibling::input`)
            await hobby.check()
            await page.waitForTimeout(1000)
        }
    
}
await selectHobbies(page,["Sports", "Reading"])

   
    // 10.Upload photo

    const fileupload=page.locator("//input[@type='file']")
    await fileupload.setInputFiles("C:/Users/Abhay/OneDrive/Desktop/typescript/playwrightSession/tests/assignment_playwright/IMAGES/Screenshot 2026-03-23 205007.png")

    // 11.Submit Details

    await page.getByRole('button',{name:"submit"}).click()

    // verify form submission 

    await expect(page.getByText("Thanks for submitting the form")).toBeVisible();

    
})