 // run the command on the vs code practice git hub = node practice1.js
 // js is synchronomous and single threaded language means run only one at a time and in synchronomous manner.
//   function sum(){
//     const age = 26
//     console.log(age)
//   }
//   console.log(sum)

  // it works like goes memory and code block . 
//   var n = 3
//   function square(num){
//     var ans = (num  * num)
//     return(ans)
//   }

  // call stack - managing all execution context. call stack maintans the order of execution context
  // how it will work last goes first. from the scope or the container or the block.
  // hoisting in javascript - (variables and function declaration are moved at their top of containing scopes during the compilation phase.)
  // however only declration are hosited not the initialization.

//   var fruit = "apple"
//   function vegi(){
//     console.log("santosh")
//   }
//   vegi()
//   console.log(fruit)

// var - globally scopes so if write the code outside block or inside block it will work and print value
// let and const - block scope so that the it will work inside block not provide the vlue outside.

// eg:
// function getname(){
//     var fruitname = 'apple'
//     let veginame = 'tamota'
//     const flowernme = "gulab"
// }
// console.log(fruitname)
// // console.log(veginame)
// // console.log(flowernme)
// console.log(getname)


//how function works and variable evironment
// every execution context mintains their own space.
// they have their own memory space 
// local and global space
// function is reusable block of code to perform the task

// var x = 10
// a()
// b ()
// console.log(x)
// function a (){
//      var x=100 
//      console.log(x)
// }
// function b (){
//     var y=120 
//     console.log(y)
// }

// shortest javascript program is nothing but the empty program
// window and this keyword
// created any varibles and function this is global space.
// this get attach to window == this

// var a=20
// function b(){
// }

//  udefined and defined
// this is undefined = declared but no assign the value
// let x= ''
// console.log(x)

// this is not defined = not declared yet
// console.log(y)


// scope chain and lexical environment
// local = this.window
// closure (a) = b=10
// global (a) = f(a)
// function a(){
//     const b= 100
//     c()
//     function c(){
//         var d = 120
//         console.log(b)
//         d()
//     }
//     console.log(d) 
// }
// console.log(a)

//  let and const declaration hoisted.
// temporal dead zone - period between the let and const variable declared and its initilization
// During this period accesing vriable and result referance error
// let and const - declaration are hosited memory is allocated at start of execution
// var is not iniialized by default undefined and it goes under the temporal dead zone.
// syntax error - incorrect syntax
// referance error - trying access a variable hasnt been out scope declared.
// type error - value is not expected type

// block scope :
// var a = 20
// {
//   let a= 30
// }
// console.log(a)

// let b = 30
// {
//   const b =50
// }
// console.log(b)

// var c = 80
// {
//   const c = 50
// }
// console.log(c)

// we cant shaddow the let and const cant prnt block scope .
// clousers in js
// clousers is nothing but the function is bind together with its lexcal components .
// function along with the lexical components.
// closure is combinations of function bundled together with lecal comonent.

// setTimeout and closures in js
// settimeout is nothng but exeute the some piece of code afer some tie of delay is known as setTimeout.
// eg setTimeout:
// var a= 200
// setTimeout(function x(){
//   console.log(a)
// }, 4000)

// eg: setTieout with clousre
// function y(){
//   var ( i=1, i<=10, i++)
//     setTimeout(function(){
// console.log(i)
//   }, 2000)
// }

// for var it will print - 6,6,6,6,6,6

// function y(){
//   let (i=1, i<=10, i++)
//     setTimeout(function(){
// console.log(i)
//   }, 2000)
// }

// for let it wll print - 1,2,3,4,5,6

// Diving deeper into function / first class / Annonymous function
// Annonomus function : A function without name 
// Eg:
// function(){

// }

//  named function expression :
//eg:
// var b =32
//  function xyz(){

// }

// parameter and arguments
// parameter = 


//  First class function : abiliy of vribale can be declred and this cn be assigned to the another functon and this another function return is know as first class citizens.

// Callback function: take a function pass it into the anoher function.
// eg:
// function a (){
//   console.log(28)
// }
// a()
// 1 callstack and 1 main thread it wont execute other code


// Garbage collection and Event Listner: 


// Destructuring = means that in object lot of data is present and we want call specific data from that object by using destruct method.
// eg:
// const obj = {
//   name: "san",
//   prof: "A",
//   age: 30
// }
// console.log(obj.age)

// spread operator: exsiting array or object copy as it is all and send or paste to the other array or object. means combine and merge this 2 array.
// eg:
// const x= [1,2,4,5,7,8,9]
// const y= [2,3,5,7,8,9,0]

// const xy = [...x,...y]
// console.log(xy) 

// Memory leak:
// memory leak is nothing but the when component is render in page then this component create the space of that page by using the MOunting Phase
// by Mounting - create space in page 
// by unmounting - we can remove the space tht can be allowed the component create space in page.
// by using mounting and unmounting we can avoid the memory leak.
// eg:
// useEffect =()=>{

// }
// setTimeout({

// }, 1000)


// problem = const x = [1,2,[3,4,[5,6]]]
// const x = [1,2,[3,4,[5,6]]]
// const y = x.toString()
// console.log(y)
// const z = y.split(",")
// let finalArr = []
// z.map(item=>{
//   finalArr.push(parseInt.item)
// })
// console.log(finalArr)


// javascript currying - in currying on function process we can nexted the function and that will return the new function.
// eg:
// const sum = (x)=>{
//   return (y)=>{
//     return (z)=>{
// return x+y+z
//     }
//   }
// }
// console.log(sum)

// javascript error handling - 
// - try = main code block to run and main logic part we can written in the try.
// - catch = handle errors if try statemnts gives an error / those logic when we can show error part in that
// - finally = must run the code / statemnts
// - throw = define the custom error

 













