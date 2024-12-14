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

 
// Async operations
// javascript is synchromomous single threaded language but we can use as sync operation also by using the Settimeout.
// eg:
// console.log("my name")
// setTimeout(()=>{
//   console.log("sachamentosh")
// }, 10000)
// console.log("Sntosh")

// map function and for each function
// map function is used for the any multply and changes the object inside the Array then we can use the map function.
// in that we can use reduce function also
// in map we can use the reduce function also.
// eg:
// let x = [1,2,3,5,6,7,9]
// let newArr1 = x.map(item=>{
//   return (item * item)
// }).reduce((x,y)=>{
//   return x + y
// })
// console.log(newArr1)
// For Each is also same but it will only iterate the value. and when using the reduce function inside the foreach it will get error.
// eg: 
// let x =  [2,3,4,5,6,8]
// let newArr2 = x.forEach(item =>{
//   return (item * item)
// }).reduce ((x,y)=>{
//   return (x - y)
// })
// console.log(newArr2)

// Async Await funcion and then 



// Promisses - 


// for off and for in loop


// callback function


// variables = various types of variable used like let, var, const, nothing 
// scopes = in that any value you can give only access in that scopes not get out of the scopes.
// eg:
//  let a = 100 
//  function age (){
//   let b = 200
//   console.log(a)
//    console.log(b)
  
//  }
//  console.log(age)


// Strings = 
// eg:
// let case1 = "Santosh chame"
// console.log(case1.length)
// let y = case1.slice(0,4)
// console.log(y)
// let z = case1.substring(3,7)


// Arrays = method/ sorts 



// map / Filter/ Reduce

// let x = [1,3,5,6,8,10,23]
// let newArr = x.map((item)=>{
//    return(item * item)
// })
// console.log(newArr)

// let filterArr = x.filter((item)=>{
//  return (item % 2 == 0)
// })
// console.log(filterArr)

// let reduceArr = x.reduce((newArr, filterArr)=>{
//   return (newArr +  filterArr)
// })
// console.log(reduceArr)

// two types of datattyes : primitaive and non primitative
// primitive: String, Number, Boolearn, null, undefined, Symbol, BigInt

const myArr = [12,23,45,13,66,67,77,90]
// console.log(myArr[1])
//  myArr.push(3) -  last value add the to he list
// myArr.pop(4)  - last value remove from the list
// myArr.unshift(9)  - first value add to the list
// myArr.shift(10) - first value remove from the list

// console.log(myArr.includes(5));
// console.log(myArr.indexOf(3));
// console.log(myArr)

// console.log("A ", myArr);

// const myn1 = myArr.slice(1, 3)  = slice means the starts two number not taking or include the last number in that list
// }
// console.log(myn1);
// console.log("B ", myArr);

// const myn2 = myArr.splice(1, 3)  == in splice the both number includes 
// console.log("C ", myArr);
// console.log(myn2);

// const myArr2= newArr(1,2,3,87,5,6,12,90)
// console.log(myArr2)

// const marvel_heros = ["thor", "Ironman", "spiderman"]
// const dc_heros = ["superman", "flash", "batman"]

// marvel_heros.push(dc_heros)
// console.log(marvel_heros);
// console.log(marvel_heros[3][1]);

// const allHeros = marvel_heros.concat(dc_heros)


// by using the spread operator and concat mehod we can add two array.
// const all_new_heros = [...marvel_heros, ...dc_heros]
// console.log(all_new_heros);

// const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]   = for every number of differnt array formt we can add means we cn do [].flat(infiniy)] method
// const real_another_array = another_array.flat(Infinity)
// console.log(real_another_array);

// singleton
// Object.create

// object literals

// const mySym = Symbol("key1")
// const JsUser = {
//     name: "Hitesh",
//     "full name": "Hitesh Choudhary",
//     [mySym]: "mykey1",
//     age: 18,
//     location: "Jaipur",
//     email: "hitesh@google.com",
//     isLoggedIn: false,
//     lastLoginDays: ["Monday", "Saturday"]
// }

// console.log(JsUser.email)
// console.log(JsUser["email"])
// console.log(JsUser["full name"])
// console.log(JsUser[mySym])


// function 

// function myfullname(){
//         console.log("H");
//         console.log("S");
//         console.log("A");
//         console.log("N");
//         console.log("T");
//         console.log("O");
//         console.log("S");
//         console.log("H");

// }
// console.log(myfullname)
// myfullname()

// function addTwoNumbers(number1, number2){
//     console.log(number1 + number2);
//  }
//  console.log(addTwoNumbers(2,4))





























