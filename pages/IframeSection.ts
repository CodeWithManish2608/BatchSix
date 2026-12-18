import{Page, expect}from '@playwright/test'


export class iframe{
    constructor(private page:Page){}

    async iframe()
    {
        const frame =  this.page.frameLocator('#iframe-section')

        await frame.getByTestId('iframe-input').fill('Hello World')
        await frame.locator('#iframe-submit').click()
        await expect(frame.getByTestId('iframe-message')).toContainText('Submitted: Hello World')

    }

    async nestedIframe()
    {
        const child = this.page.frameLocator('#parent-iframe').frameLocator('#child-iframe')

        await child.getByPlaceholder('Type in child iframe...').fill('Hi I am child')

        await child.getByRole('button', { name: 'Submit' }).click()

    }
}