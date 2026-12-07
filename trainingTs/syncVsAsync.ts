//synchronous
/*
console.log('1') //1sec

console.log('2')// 2sec

console.log('3')//1sec
*/

//asynchronous

console.log('1') 

setTimeout(()=>{
    console.log('2')
},3000)

console.log('3')