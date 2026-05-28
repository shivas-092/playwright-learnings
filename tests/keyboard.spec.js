import { expect , test} from '@playwright/test';

test("keyboard events",async({page})=>{

await page.goto("https://www.google.com")

await page.locator ("textarea[name='q']").focus()

await page.keyboard.type("current weather in sircilla ")

// await page.keyboard.press("Enter") //single key

await page.keyboard.press( 'ArrowLeft')
await page.keyboard.down( 'Shift')
for( let i=0;i<8;i++){
await page.keyboard.press( 'ArrowLeft')
}

await page.keyboard.up('Shift')

await page.keyboard.press("Backspace")

await page.keyboard.type("current weather in hyderabad ")

await page.keyboard.press("Enter")




// await page.keyboard.press( 'Control+c')

// await page.keyboard.press('Backspace')
// await page.keyboard.press( 'Control+v')




})