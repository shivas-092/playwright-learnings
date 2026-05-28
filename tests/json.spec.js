import {test, expect} from '@playwright/test'

const testdata= JSON.parse(JSON.stringify (require ("../tests/signup.json")))

test.skip ("network", async ({page})=> {


await page.goto("https://freelance-learn-automation.vercel.app/login")

await page.getByRole('link', { name: 'New user? Signup' }).click()

await page.getByRole('textbox', { name: 'Name' }).fill(testdata.Name)
await page.getByPlaceholder('Email').fill(testdata.Email)
await page.getByRole('textbox', { name: 'Password' }).fill(testdata.Password)
await page.getByRole('checkbox', { name: testdata.Interests[2], exact: true }).check()
await page.locator(`input[value="${testdata.Gender}"]`).check()
await page.getByRole('combobox').first().selectOption(testdata.State)
await page.locator('#hobbies').selectOption(testdata.Hobbies)

await page.getByRole('button', { name: 'Sign up' }).click()



})

const multi= JSON.parse(JSON.stringify (require ("../tests/testdata.json")))

test.describe("data driven login" 
    , function()
{
    for(const data of multi)
        test("login with " + data.Email, async ({page})=> {
            await page.goto("https://freelance-learn-automation.vercel.app/login")
            await page.getByPlaceholder('Enter Email').fill(data.Email)
            await page.getByPlaceholder('Enter Password').fill(data.Password)
            await page.getByRole('button', { name: 'Sign in' }).click()
        })
})

