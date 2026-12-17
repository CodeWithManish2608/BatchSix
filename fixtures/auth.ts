import{test as base, expect}from '@playwright/test'


type Myfixture = {
    auth : any;
}
//pw -> test and page and what we have auth and testCase
export const testCase = base.extend<Myfixture>({
    auth: async ({page}, use)=>
    {
        const creds ={
            username: 'Admin',
            password: 'Hello@123'
        }   
        const baseUrl ='https://automationpracticehubapp.netlify.app/'
        await page.goto(baseUrl)
        const username = page.getByPlaceholder('Admin')
        await username.fill(creds.username)
        const password = page.getByTestId('login-password')
        await password.fill(creds.password)
        await page.getByText('Sign In', {exact: true}).click()

        await use(page)

        //optional cleanup
    }

})