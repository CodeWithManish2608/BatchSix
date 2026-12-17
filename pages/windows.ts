import{Page, BrowserContext, expect}from '@playwright/test'

export class windows{
    constructor(private page: Page){}


    //page/auth -  parent window page.locator/auth.locator
    //newWindow - newWindow.locator
    //newTab - newTab.locator

    async OpenNewWindow(context: BrowserContext)
    {
            //
            const [newWindow] = await Promise.all([
                context.waitForEvent('page'),
                this.page.getByTestId('open-window-btn').click()
            ])
            const heading = newWindow.locator('#popup-heading')
            console.log(await heading.innerText())
            
    }

      async dragtodrop()
    {
        await this.page.locator('#nav-advanced-elements').click()
        const source = this.page.getByTestId('drag-source')
        const target = this.page.getByLabel('Drop target area')

        await source.dragTo(target)
    }

    async OpenNewTab(context: BrowserContext)
    {
          const [newTab] = await Promise.all([
                context.waitForEvent('page'),
                this.page.getByTestId('open-tab-btn').click()
            ])
            const heading = newTab.locator('#tab-heading')
            console.log(await heading.innerText())
    }
    async MultiWindow(context: BrowserContext)
    {
        await this.page.getByLabel('Open Multiple Windows').click()

        await expect.poll(async ()=> context.pages().length).toBe(6)

        const x = context.pages()

        for(let i=0; i<x.length; i++)
        {
            const y = x[i]
            if(!y) continue
            console.log(await y.title())
        }


    }
}