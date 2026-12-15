import{testCase}from '../fixtures/auth'
import{dragNdrop}from '../pages/dragNDrop'

testCase('Verify drag to drop', async({auth})=>{

    const x = new dragNdrop(auth)
    await x.dragtodrop()
})