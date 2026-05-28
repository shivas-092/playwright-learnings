import { expect , test} from '@playwright/test';
import loginpage from '../pages/login';
import  logoutpage  from '../pages/logout';
test("pom automation",async({page})=>{

await page.goto("https://automationexercise.com/login")

const b = new loginpage(page)

await b.logintoapp()

const c = new logoutpage(page)

await c.logoutapp()

})


