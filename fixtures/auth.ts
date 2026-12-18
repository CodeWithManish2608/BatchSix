import{test as base, expect}from '@playwright/test'


type Myfixture = {
    auth : any;
}
//pw -> test and page and what we have auth and testCase
export const testCase = base.extend<Myfixture>({
    auth: async ({page}, use)=>
    {
        // const creds ={
        //     username: 'Admin',
        //     password: 'Hello@123'
        // }   
       
        await page.goto(process.env.BASEURL)

        const username = page.getByPlaceholder('Admin')
        await username.fill(process.env.USERNAME)

        const password = page.getByTestId('login-password')
        await password.fill(process.env.PASSWORD)
        
        await page.getByText('Sign In', {exact: true}).click()

        await use(page)

        //optional cleanup
    }

})