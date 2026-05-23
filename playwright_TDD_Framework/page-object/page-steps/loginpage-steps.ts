import { Page } from '@playwright/test'
import config from '../../config/config.json' with {type:'json'}
import { Webcommons } from '../../commons/ui/web-commons.ts'
import loginElements from '../page-elements/loginpage-element.json' with {type:'json'}   // TypeScript reads the JSON file and stores all JSON data inside the variable: (loginelement)


// this class contain all common method or step definitions related to the loginpage
export class LoginPageSteps{

    page:Page;
    web:Webcommons;

    constructor(page:Page){
        this.page=page
        this.web= new Webcommons(this.page)   // we have created obj of webcommons file so we can access method from that class
    }

    // method to launch the application 

    async launchtheApplication():Promise<void>{
        await this.web.launchApp(config.app.url,config.app.title)
    }

  
    // Method to verify login page is displayed

    async VerifyLoginPageisDisplayed(){
        await this.web.isElementVisible(loginElements.loginHeader)
    }

    // Method to enter uname and pwd

    async enterUsernameAndPassword(username:string,pwd:string){
        await this.web.enterText(loginElements.email,username)
        await this.web.enterText(loginElements.password,pwd)

    }

    // method to click on login button 

    async clickLoginButton(){
        await this.web.clickElement(loginElements.loginButton)
    }

    // method to click forgot link 

    async ClickforgotLink(){
        await this.web.clickElement(loginElements.forgotLink)
    }

    // method to verify landed on the forgot pwd page

    async verifyLandedOnFogotPage(){
        await this.web.isElementVisible(loginElements.forgotpasswordPage)
    }
   
    // method to verify landed on the forgot pwd page

   
    async verifySignUpLinkIsDisplayed(){
        await this.web.isElementVisible(loginElements.createAccount)
    }

    // method to verify invalid username and password

    async verifyErrorMessageOnInvalidCredentials(){
        await this.web.isElementVisible(loginElements.invalidCredentials)
    }

}
