import{Page, expect}from '@playwright/test'

export class formPage{
    constructor(private page:Page){
        
    }

    async fillFrom()
    {
         const { page } = this; // Extract 'page' once
        await page.getByPlaceholder('Enter your first name').fill('John')

        await page.getByTestId('last-name').fill('Test1234')

        await page.getByTestId('email').fill('john@test.com')

        await page.locator('#password').fill('Hello@000')

        await page.locator("//textarea[@name='feedback']").fill('I am good')

        await page.getByRole('button', {name: 'Submit'}).first().click()

        await expect(page.getByTestId('submit-success-message')).toBeVisible()

        //details saved successfully

        await expect(page.getByTestId('submit-success-message')).toHaveText('details saved successfully')

        await expect(page.getByTestId('submit-success-message')).toContainText('details saved ')
    }

    async VerifyBtns()
    {
         const { page } = this; // Extract 'page' once
        const buttons = page.locator('#buttons-section').getByRole('button')

        await buttons.nth(0).click()  //submit
        await buttons.nth(1).click() //save
        await buttons.nth(2).click() //rest
       // await buttons.nth(3).click()



    //     await page.getByTestId('submit-btn').last().click()
    //     await expect(page.getByTestId('button-alert')).toContainText('Form submitted successfully!')

    //    await page.getByRole("button", {name : 'Save'}).nth(0).click()
    //     await expect(page.locator('#button-alert')).toHaveText('Data saved!')

    //    const resetBtn =  page.locator('#reset-btn')

    //    await resetBtn.click()
    //    await expect(resetBtn).toBeEnabled()

    //    await expect(page.getByTestId('disabled-btn')).toBeDisabled()


    }
}