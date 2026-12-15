// import{Page}from '@playwright/test'

// export class login{
//     constructor(private page:Page){}

//     //playwright login code

//     // async doLogin()
//     {
//         const creds ={
//             username: 'Admin',
//             password: 'Hello@123'
//         }   
//         const baseUrl ='https://automationpracticehubapp.netlify.app/'
//         await this.page.goto(baseUrl)
//         const username = this.page.getByPlaceholder('Admin')
//         await username.fill(creds.username)
//         const password = this.page.getByTestId('login-password')
//         await password.fill(creds.password)
//         await this.page.getByText('Sign In', {exact: true}).click()
//     }

// }