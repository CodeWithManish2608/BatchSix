import{Page, Locator}from '@playwright/test'

export class helper{ 
    constructor(private page:Page){}


    async write(x:Locator, value: string)
    {
        await x.fill(value)
        console.log("I have added text into input " + value)
    }
    async click(x:Locator)
    {
        console.log('clicking on button')
        await x.click()
        console.log('element clicked')
    }
    async takeScreenshot(name: string)
    {
        await this.page.screenshot({
           // fullPage: true,
            path:`screenshot/${name}.png`
        })

    }

}