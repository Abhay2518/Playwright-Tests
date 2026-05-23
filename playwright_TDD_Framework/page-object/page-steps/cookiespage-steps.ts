import { Page } from '@playwright/test'
import { Webcommons } from '../../commons/ui/web-commons.ts'
import cookiesElements from '../page-elements/cookiespage-element.json' with {type:'json'}   // TypeScript reads the JSON file and stores all JSON data inside the variable: (loginelement)

// this class contain all common method or step definitions related to the loginpage
export class CookiesPageSteps{

    page:Page;
    web:Webcommons;

    constructor(page:Page){
        this.page=page
        this.web= new Webcommons(this.page)   // we have created obj of webcommons file so we can access method from that class
    }

    // method to verify cookies page is displayed 

    async VerifyCookiesPageIsDisplayed(){
        await this.web.isElementVisible(cookiesElements.cookiesHeader);    // from cookieselement we pass cookies header locator
    }

    // Method to verify content of cookies page
    async verifyCookiesPopuptext(expectedcontent:string){
            await this.web.verifyText(cookiesElements.cookiesContent,expectedcontent)        // expectedcontent we will pass from testdata file from testcase
    }

    // Method to verify logos displayed on the cookies popup 

    async verifyLogos(){
        await this.web.isElementVisible(cookiesElements.CreatioPopupLogo);
        await this.web.isElementVisible(cookiesElements.CookiebotPopupLogo);
    }

    // Method to verify all the selection buttons displayed in the cookies popup 

    async VerifycookiespageSelectionButtons(){

        await this.web.isElementVisible(cookiesElements.allowAllButton)
        await this.web.isElementVisible(cookiesElements.denyButton)
        await this.web.isElementVisible(cookiesElements.allowSelectionButton)
    }    

    // method to verify all switch button displayed in cookies popup
    async VerifycookiespageSwitchButtons(){

        await this.web.isElementVisible(cookiesElements.MarketingSwitchButton)
        await this.web.isElementVisible(cookiesElements.StatisticSwitchButton)
        await this.web.isElementVisible(cookiesElements.necessarySwitchButton)
        await this.web.isElementVisible(cookiesElements.preferencesSwitchButton)
    }

    // method to verify show details link is displayed in the cookies popup

    async verifyShowDetailsLink()
    {
        await this.web.isElementVisible(cookiesElements.showDetailsLink)
    }

    // method to click on show details link in the cookies popup

    async clickonShowDetailsLink(){
        await this.web.clickElement(cookiesElements.showDetailsLink)
    }

    // Method to click on allow all button in cookies popup

    async clickOnAllowAllButton(){
        await this.web.clickElement(cookiesElements.allowAllButton)
    }

    // select button using user input 

    async clickOnButtonByUserInput(buttonName:string){

        switch(buttonName.toLowerCase())
        {
            case 'allow all':
                await this.web.clickElement(cookiesElements.allowAllButton)
                break;
            case 'allow selection':
                await this.web.clickElement(cookiesElements.allowSelectionButton)
                break; 
            case 'deny':
                await this.web.clickElement(cookiesElements.denyButton)
                break;
            default:
                throw new Error(`invalid button name: ${buttonName}`) 
        }
    }

    async VerifyCookiesPopupIsClosed(){
        await this.web.isElementVisible(cookiesElements.cookiesHeader)
         
    }



}

  



