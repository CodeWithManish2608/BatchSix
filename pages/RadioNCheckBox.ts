import{Page, expect}from '@playwright/test'

export class RadioCheckBox{
    constructor(private page: Page){}

    async radio(){
        const page = this.page

        const male_radioBtn = page.getByTestId('gender-male') 
        await male_radioBtn.check()
        await expect(male_radioBtn).toBeChecked()
        const VerifyRadio = page.locator('#radio-selection')
        await expect(VerifyRadio).toContainText('Selected')

    }
    async checkbox()
    {
        const page =this.page
        const terms = page.locator('#terms-checkbox')
        await terms.check()
        await expect(terms).toBeChecked()

        await page.waitForTimeout(2000)

        await terms.uncheck()
        await expect(terms).not.toBeChecked()

        await terms.scrollIntoViewIfNeeded()

    }
}