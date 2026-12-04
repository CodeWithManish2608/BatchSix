
//String, number and boolean
//array and object

//Type coercion 
/*
console.log(5 + '5')

console.log(10 + 'Hello')

console.log(20/'5')
*/

//comparator
//strict equality === it will not convert the datatype
//loose equality == this will convert the datatype

//console.log(null == undefined)

//console.log(typeof(null))

//map-> return new array
/*const numbers = [1,2,3,4,5]
const result = numbers.map(x => x*2)
result.push(6)
console.log(result)
console.log(numbers)
*/

//find - only first item return which matched
const numbers = [10,20,30,40,50]

const res = numbers.find(x => x > 30 )
console.log(res)

//filter => it returns all matching items
// const details = [
//     {ename: 'Manish',
//     salary: 5}, 
//     {ename: 'vishwas',
//     salary:10
//     }
// ]
// const result = details.filter(x => x.salary >7)
// console.log(result)
