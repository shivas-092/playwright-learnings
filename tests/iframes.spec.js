import { expect, test } from "@playwright/test";

test("iframe", async({page})=>{

await page.goto("https://www.launchconsulting.com/contact")

  await page.evaluate(() => window.scrollBy({ top: 700, behavior: 'smooth' }));

  //let f1 =  page.frameLocator("//iframe[@id='hs-form-iframe-1']")
  await page.frameLocator('#hs-form-iframe-1').getByLabel('First Name*').fill("shivas")
  await page.frameLocator('#hs-form-iframe-1').getByLabel('Last Name*').type("billa")

  await page.frameLocator('#hs-form-iframe-1').getByLabel('Email*').fill("shivas@launch.com")

  await page.frameLocator('#hs-form-iframe-1').getByLabel('How can we help? Please select one.*').click()
  //await page.frameLocator('#hs-form-iframe-1').locator('option').filter({ hasText: 'I want to learn more about your services' }).click()


// const gyu= page.frameLocator('#hs-form-iframe-1')
// await gyu.locator("//iframe[@id='hs-form-iframe-1']")
//   .selectOption('I want to learn more about your services')

//const contactFrame = page.frameLocator('#hs-form-iframe-0');

// Select by visible text



  
  

await page.pause()




})



















