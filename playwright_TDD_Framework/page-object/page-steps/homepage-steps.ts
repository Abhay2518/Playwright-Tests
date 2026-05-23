import {Page} from '@playwright/test'
import { Webcommons } from '../../commons/ui/web-commons.ts'
import homepageElement from '../page-elements/homepage-element.json' with {type:'json'}
import loginElements from '../page-elements/loginpage-element.json' with {type:'json'}   // TypeScript reads the JSON file and stores all JSON data inside the variable: (loginelement)

export class HomepageSteps{

    page:Page;
    web:Webcommons;

    constructor(page:Page)
    {
        this.page=page
        this.web= new Webcommons(this.page)
    }

    // method to verify homepage is displayed

    async verifyHomepageIsDisplayed(){
        await this.web.isElementVisible(homepageElement.Headerlink)
    }

    // method to click on profile 
    async clickOnProfile(){
        await this.web.clickElement(homepageElement.userProfile)
    }

    // method to click on logout button 

    async Clicklogout(){
        await this.web.clickElement(homepageElement.logout)
    }

    // verify user logout successfully

    async verifyUserLoggedOutSuccessfully(){
        await this.web.isElementVisible(loginElements.loginHeader)
    }
}