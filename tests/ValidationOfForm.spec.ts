import{testCase}from '../fixtures/auth'

import {formPage}from '../pages/textInputs'


testCase('TC-001 Verify login and Form Submission', async ({auth})=>{
 
  const formFill = new formPage(auth)
  await formFill.fillFrom()
  await formFill.VerifyBtns()


})