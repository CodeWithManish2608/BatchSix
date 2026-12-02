import{test, expect}from '@playwright/test'
import{login}from '../pages/login'
import {formPage}from '../pages/textInputs'


test('TC-001 Verify login and Form Submission', async ({page})=>{
 

  const auth = new login(page)
  await auth.doLogin()

  const formFill = new formPage(page)
  //await formFill.fillFrom()
  await formFill.VerifyBtns()


})