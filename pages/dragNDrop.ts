import{Page, BrowserContext}from '@playwright/test'

export class dragNdrop{
    constructor(private page:Page){}

    async dragtodrop()
    {
        await this.page.locator('#nav-advanced-elements').click()
        const source = this.page.getByTestId('drag-source')
        const target = this.page.getByLabel('Drop target area')

        await source.dragTo(target)
    }
}