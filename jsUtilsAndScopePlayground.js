//  Part A: JavaScript Utilities Library (Functions)
// --Function declaration--
// --Prime numbers--
// function prime_number(num) {
//   if (num < 2) {
//     return false;
//   }
//   for (let i = 2; i < Math.sqrt(num); i++) {
//     if (num % i == 0) {
//       return false;
//     }
//   }
//   return true;
// }
// console.log(prime_number(13))

// --palindrome numbers--
// function palindrome(num){
//     let original=num
//     let reversed=0
//     while(original>0){
//         let digit=original%10
//         reversed=(reversed*10)+digit
//         original=Math.floor(original/10)
//     }
//     return reversed==num
// }
// console.log(palindrome(133))

// --Arrow functions--
// --find >10 in array--
// let nums = [11,5, 12, 8, 130, 44];
// const func = () => {
//   let arr = [];
//   for (let i = 0; i < nums.length; i++) {
//     if (nums[i] > 10) {
//       arr.push(nums[i])
//     }
//   }
//   return arr;
// };
// console.log(func(nums))

// --Twosums problem--
// let nums = [2, 7, 11, 15];
// target = 9;
// const twoSum = () => {
//   for (let i = 0; i < nums.length - 1; i++) {
//     for (let j = i + 1; j < nums.length; j++) {
//       if (nums[i] + nums[j] == target) {
//         return [i, j];
//       }
//     }
//   }
// };
// console.log(twoSum(nums, target));

// --Function expression--
// --repeat character counter--
// const repeatCounter=function(str){
//     let result=""
//     let count=1
//     for(let i=0; i<str.length;i++){
//         if(str[i]==str[i+1]){
//             count++
//         }else{
//             result+=str[i]+count
//             count=1
//         }
//     }
//     return result
// }
// console.log(repeatCounter('AAABBC'))
// console.log(repeatCounter('RRG'))

// --Count Area--
// const Area=function(width,height){
//     return width*height
// }
// console.log(Area(5,3))

// Part B: Scope Simulation & Analysis
// --testing for global variables--
// let num1=18
// let num2=10
// const sum=()=>{return num1+num2}
// // as variables are global we can use them wherever we want
// console.log("Outside function:", num1+num2)
// console.log('Inside function:',sum())

// --testing for function and block scope--
// const ScopeTest=()=>{
//     var functionVar ='Var is visible everywhere in ScopeTest function'
//     // inside Block scope
//     if(true){
//         let blockLet='visible only in scope blocklet'
//         const blockConst='also visible only in scope blockConst'

//         // Var is hoisted inside all the function block
//         console.log(functionVar)
//         // let and const are in the block scope
//         console.log('Inside if block I can see', blockLet, 'and', blockConst)
//     }
//     //console.log(blockConst, blockLet)//here we have an error

//     const NestedFunc=()=>{
//         console.log('for NestedFunc var is visible:',functionVar)

//         // Here for let or const variables we are having a trouble
//         // console.log(blockConst, blockLet)
//     }
//     NestedFunc()
// }
// ScopeTest()

//   Part C: Hoisting & TDZ Debugger

// // We haven't got TDZ for var
// console.log(a)//undefined, var is hoisted only left side it knows that there is variable a, just it is undefined
// var a=10
// console.log(a)// will return 10

// Actually let and const are hoisted, as js is interpreting language, it is firstly reading left side in let/const and returns that they are not initialized
// {
//     // --Start of TD--Z
//     // console.log(a)// Here we have referenceError, let isn't accessible before initialization
//     let a=10
//     // --End of TDZ--

//     console.log(a)
// }
