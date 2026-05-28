import {test, expect} from '@playwright/test'

test ("pom", async ({page})=> {

    await page.goto("https://the-internet.herokuapp.com/checkboxes")

  //await page.locator('form#checkboxes input').first().check();
  //await page.locator("//form[@id='checkboxes']//input").filter({hasText:"checkbox 1"}).check()
  //await page.locator("input:nth-child(1)").check()

  await page.locator('form#checkboxes input').last().setChecked(false);
  await page.waitForTimeout(2000)
  await page.locator("//input[2]").check()

            
await page.waitForTimeout(3000)


})
