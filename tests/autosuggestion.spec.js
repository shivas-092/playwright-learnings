import { expect, test} from '@playwright/test'

test(" autocompletion", async({page})=> {

    await page.goto ("https:/www.google.com/")
    await page.locator('[name="q"]').type("daily news digest")
    await page.waitForSelector("//div[@id='Alh6id']")
    await page.keyboard.press('ArrowDown')
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('Enter')

await page.pause()


})