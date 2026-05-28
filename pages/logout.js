import {locater,page} from "@playwright/test"
export class logoutpage{
 

    constructor (page){

        this.page = page
        this.btn = "a[href='/logout']"
    
    }

async logoutapp(){


    await this.page.click(this.btn)
}

}

module.exports =logoutpage