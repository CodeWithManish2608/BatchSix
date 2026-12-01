import{test, expect}from '@playwright/test'

test('TC-002 Verify title', async ({page})=>{
  //logic
  test.setTimeout(20000)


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


  // await page.getByTestId('login-submit')
  // .filter({ visible: false }).click();
  //await expect(signBtn).toBeVisible()
  //await page.waitForTimeout(3000) // hard coded wait please avoid
  //await page.waitForLoadState('networkidle') // use when needed
  //await page.waitForEvent('load') //use when needed


  await page.getByText('Sign In', {exact: true}).click()



})