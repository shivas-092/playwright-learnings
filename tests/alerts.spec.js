import { expect, test } from "@playwright/test";

test.skip(" alerts", async({page}) =>{



await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

await page.getByRole('button', { name: 'Click for JS Alert' }).click()

})

// page.on('confirming',async(dialogwindow) =>{

// expect(dialogwindow.type()).toContain("confirm")
// expect(dialogwindow.message()).toContain("Click for JS Confirm")
// await dialogwindow.accept() //accept() and dismiss()

// })

// await page.locator('button:has-text("Click for JS Confirm")').click()

test(" alertsq", async({page}) =>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

page.on('dialog',async(dialogwindow) =>{

expect(dialogwindow.type()).toContain("prompt")
expect(dialogwindow.message()).toContain("I am a JS prompt")
await dialogwindow.accept("helloo edw") 

})
await page.getByRole('button', { name: 'Click for JS Prompt' }).click()

await page.waitForTimeout(3500)


})