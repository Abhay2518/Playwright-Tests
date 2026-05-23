 /*This code is used to store the Playwright page object inside the 
    class so it can be used anywhere in the class methods. When an object of the class is created, 
    the constructor automatically receives the browser page in inputPage,
     and this.myPage = inputPage saves that value into the class variable myPage. After that, 
     the class can use this.myPage to perform actions like click, fill, or locator on the browser page.

     2. 
     async element(locator:string):Promise <Locator>{
    return this.myPage.locator(locator)
    }
    This method converts a locator string into a Playwright Locator.

    So instead of writing this again and again:

    this.myPage.locator(locator)

    inside every method, you created one common method:

    this.element(locator)
    */

import { Page,Locator,expect } from "@playwright/test";

export class Webcommons{                  // export::: we can export this class to other class 

    myPage: Page;                  // “This class will store a browser page inside myPage.”

    constructor(inputPage: Page) {                    // In TypeScript, after : you must write a type, and Playwright’s type is Page.
        this.myPage = inputPage;
    }

    // common method to generate webelement from locator 
    async element(locator:string):Promise <Locator>{
    return this.myPage.locator(locator)
    }

    // common method to generate webelement from different type of locator (getByText, getByRole, getByLabel, getByPlaceholder, getByTitle)

    async elements(locator:string, locatorType:string):Promise<Locator>{

        switch(locatorType){
            case 'getByText':
                return this.myPage.getByText(locator)
                break;
          
            case 'getByLabel':
                return this.myPage.getByLabel(locator)
                break;    
            case 'getByPlaceholder':
                return this.myPage.getByPlaceholder(locator)
                break;    
            
            case 'getByAltText':
                return this.myPage.getByAltText(locator)
                break;
            
            case 'getByTitle':
                return this.myPage.getByTitle(locator)
                break;  
                
            default:
                throw new Error(`Invalid locator type ${locatorType}`)   
        }


    }

    // common method to launch app 
    async launchApp(url:string, title?:string):Promise<void>{
    await this.myPage.goto(url)
    if (title)
    {
        await expect(this.myPage).toHaveTitle(title)
    }
    }
   
    // common method to scroll element

    async scrollElement(locator:string):Promise<void>{
        const element= await this.element(locator)
        await element.scrollIntoViewIfNeeded();
    }

    // common method to click an element

    async clickElement(locator:string): Promise<void> {
        const element = await this.element(locator)
        await element.click();
    }

     // fill textbox
    async enterText(locator: string, value: string): Promise<void> {
        const element = await this.element(locator);
        await element.fill(value);
    }

    // get text
    async getText(locator: string): Promise<string> {
        const element = await this.element(locator);
        return await element.textContent() || "";
    }

    // wait for element visible
    async waitForElement(locator: string): Promise<void> {
        const element = await this.element(locator);
        await element.waitFor({ state: "visible" });
    }

    // check element visible
    async isElementVisible(locator: string): Promise<void> {
        const element = await this.element(locator);
        await expect (element).toBeVisible();

    }

    // check element is enabled
    async isElementEnabled(locator:string):Promise<void>{
        const element= await this.element(locator)
        expect (element).toBeEnabled();
    }

    // check element is disappeared
    async isElementDisappeared(locator:string):Promise<void>{
        const element= await this.element(locator)
        expect (element).toBeHidden();
    }

    // clear textbox
    async clearText(locator: string): Promise<void> {
        const element = await this.element(locator);
        await element.clear();
    }

    // press keyboard key
    async pressKey(locator: string, key: string): Promise<void> {
        const element = await this.element(locator);
        await element.press(key);
    }

    // double click
    async doubleClick(locator: string): Promise<void> {
        const element = await this.element(locator);
        await element.dblclick();
    }

    // right click
    async rightClick(locator: string): Promise<void> {
        const element = await this.element(locator);
        await element.click({ button: "right" });
    }

    // hover mouse
    async hoverElement(locator: string): Promise<void> {
        const element = await this.element(locator);
        await element.hover();
    }

    // checkbox select
    async checkBox(locator: string): Promise<void> {
        const element = await this.element(locator);
        await element.check();
    }

    // uncheck checkbox
    async unCheckBox(locator: string): Promise<void> {
        const element = await this.element(locator);
        await element.uncheck();
    }

    // verify text
    async verifyText(locator: string, expectedText: string): Promise<void> {
        const element = await this.element(locator);
        await expect(element).toHaveText(expectedText);
    }

    // verify visible
    async verifyVisible(locator: string): Promise<void> {
        const element = await this.element(locator);
        await expect(element).toBeVisible();
    }

    // close browser page
    async closePage(): Promise<void> {
        await this.myPage.close();
    }


    // Select option from dropdown 
    async selectOption(locator: string, option: string): Promise<void> {
    const element = await this.element(locator);
    await this.scrollElement(locator)
    await element.selectOption(option);
}

    //  Alert handling

    async AlertHandle(action:'accept'|'dismiss', textToEnter?:string):Promise<void>{
        this.myPage.on('dialog',async(dialog)=>{
            if (action=='accept')
            {
                await dialog.accept(textToEnter);
            }
            else{
                await dialog.dismiss()
            }
        })
    }

    // Common method to get attribute value of an element 

    async getElementAttribute (locator:string, attribute:string):Promise<string|null>{
        const element = await this.element(locator);
        await this.scrollElement(locator)
        return await element.getAttribute(attribute);
    }

    // common method to upload file to an element 

    async uploadFile(locator:string, filepath:string):Promise<void>{
        const element= await this.element(locator)
        await this.scrollElement(locator)
        await element.setInputFiles(filepath)
    }

    // common method to take screenshot of page 
    async takeScreenshot(path:string):Promise<void>{
        await this.myPage.screenshot({path})
    }

}