
import {locater,page} from "@playwright/test"

export class loginpage{

  constructor (page){

    this.page = page
    this.Email ="//input[@data-qa='login-email']"
    this.Password = "//input[@placeholder='Password']"
    this.btn = "button:has-text('Login')"
  }

  async logintoapp(){

   await this.page.fill(this.Email, "test56@mail.com")
   await this.page.fill(this.Password, "admin123")
    await this.page.click(this.btn)




  }

  }
module.exports = loginpage






