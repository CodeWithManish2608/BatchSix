import{testCase}from '../fixtures/auth'
import{helper}from '../utils/uiHelper'
import{faker}from '@faker-js/faker'

testCase('Verify the form submiision', async ({auth})=>{

    const help = new helper(auth)

        const firstName =  auth.getByPlaceholder('Enter your first name')
        const lastName = auth.getByTestId('last-name')
        const email = auth.getByTestId('email')
        const password = auth.locator('#password')
        const feedback = auth.locator("//textarea[@name='feedback']")
        const submitBtn = auth.getByRole('button', {name: 'Submit'}).first()

        const fnTestData = faker.person.firstName()
        const lnTestData = faker.person.lastName()
        const emailTestData = faker.internet.email()
        const pwdTestData = faker.internet.password()
        const fdbkTestData = faker.animal.bird()



        await help.write(firstName, fnTestData)
        await help.write(lastName, lnTestData)
        await help.write(email, emailTestData)
        await help.write(password, pwdTestData)
        await help.write(feedback, fdbkTestData)
        await help.click(submitBtn)
        await help.takeScreenshot("Form Submitted Successfully")
})