// var , let , const  chapter = main = [differnce var,let,const / hosting / tempral / ]

// var is global scoped and var and let is block scoped.
// var and let can be reassigned and const cant be reassigned
// var is hoisted and initialized as undefined but the let and const can be hoisted but not initalized.
// let and const can not be redecalred in the same scope.
// var can redeclred
// const can not be reassigned

// temporal dead zone = let and const is hoisted but not initalized it goes on the temporal dead zone. == declared but the not display valueknown as dead zone.
// hoisted concept = we can declare the variable and functon top of the block scope or declartion scope during their compilation phase or execution phase.
// console.log(a)
// var a=5   =  hoisted but fist time it gives the undefined
// let a=6  = hoisted but gives error because they can initalized this value
// const a= 7 = hoisted but gives error because they can initalized this value
// with  function hoised = is fully hoisted
// santosh()
// function santosh(){
//     console.log("my fruit")
// }

// const obj = { name: "John" };
//  obj.name = "Doe";
// console.log(obj.name);
// block scoping
// function abc (){
//    if(true){
//         var z= 100;
//         let y= 50;
//    }
//    console.log(y); // refernce error get because let is block scope balue is not outside of scope
//    console.log(z); // print value because it is global scope
// }
// abc()

// let x;  var y;=  for both x and y vallid but get undefined
// const y; = missing initalizer / syntax error get

// for (var i = 0; i < 3; i++) {
//     setTimeout(() => console.log(i), 1000);
//   }
// // 3,3,3 prints because gloabal scope it goes into the block and shared across all iteration.

// for (let i=3; i>0; i++){
//     setTimeout(() => console.log(i), 1000)
// }
// 0, 1, 2 = it is block scope it goes block and afer print 0 goes outside and display value. new binding for each iteration.

// provide the example of hoisted
//  console.log(b)
//  var b = 100;
//  console.log(a)
//  let a = 41;

//////////////////////////////////////////////////////////////////////////////////

// Data types topic question start == main = [how many types of datatype / null & undefined diffence / shallow copy and deep copy]

// Primitive DataTypes: stored by value : string, number, bigint, boolean, undefined, symbol, and null.
// Non-Primitive DataType: stored by refernce : object (includes arrays, functions, dates, etc.).
// differnce between null and undefied = null means absence of any object value / undefined means the declared but not assigned

// how to check typeoff varibale
// console.log(typeof "Hello");   // "string"
// console.log(typeof 42);        // "number"
// console.log(typeof null);      // "object"
// console.log(typeof undefined); // "undefined"

// differnce between ==  &&  ===
// console.log(5 == "5") // true losse equality so it can not check data type
// console.log(5 === "5")  //false strict equality so it can check data type

// console.log("5"  + 2)  // 52 gets because it works like operands (+) precendence take string value
// console.log("5" - 2)   // 3 gets because (-) precedence works like number

// type of null gets as object
// console.log(typeof NaN)  // number prints not a number is also type of number
// mutable - modified after creation like object,array,function
// immutable - we can not modified after creation like number,boolean,bigint,null,undefined,string

// console.log([] + {}); // ?
// console.log({} + []); // ?
// const big = 123456789
// console.log(big + 1n)

// differnce betweeen the shallow copy and deep copy
// shallow copy works like  it gives the copy of the original array means it is nexted aray it will only give orinal && spread operator like we can expand value or spread that value (...)
// deep copy works likes it gives completly differnt value it works like json.oarse(json.stringify) usng the JSON.parse(JSON.stringify(obj))
// const obj = { a: 1, b: { c: 2 } };
// const shallowCopy = { ...obj };
// console.log(shallowCopy)
// shallowCopy.b.c = 10;
// console.log(obj.b.c);

// Spread and rest operator
// spread operator means spread or unpack the element of an array, object or iterable into indiudal elements. copying or merging the arrays and objects passing and arguments.
// rest operator means collect multiple elements or properties into single array or object.

// console.log(1 + "2" + 3);  // 123
// console.log(1 + 2 + "3");  // 33
// console.log("1" + 2 + 3);   // 123
// console.log("1" + 2 - 3)   // 9
// console.log(4 - '2' - 3)   // -1

//////////////////////////////////////////////////////////////////////////////////////////

// String topics  = main = []

// reverse as sring
// function reverseString(str){
//   return str.split('').reverse().join('');
// }
// console.log(reverseString("Hello"))

// pallidrome means form boh sde gets same character like 'radar'
// function pallidrome(str){
//  const reversed = str.split('').reverse().join('');
//  return str === reversed;
// }
// console.log(pallidrome ("radar"))

// how to find non repeating character in string
// function occurence(str){
// const count = {}
// for (let char of str ){
//     count[char] = (count[char] || 0) + 1;
// }
// return count
// }
// console.log(occurence("Hellok"))

// string contains another string
// console.log("hello world".includes("world")); // true
// console.log("hello world".indexOf("world") !== -1); // true

// convert string to an array of object
// function stringtoword(str){
// return str.split('')
// }
// console.log(stringtoword("his is my name"))

// how to check starts and ends with substring
// console.log("Hello wowkbj".startsWith('Hello'))
// console.log("Wororjfkdjb Heloo".endsWith('Heloo'))

// how to remove duplictes chracter in string
// function duplicatestring(str){
// return Array.from(new Set(str)).join('');
// }

// types of strings
// console.log("Hello".charAt(1))
// console.log("Hello".indexOf("e"))
// console.log("Hello world".lastIndexOf('l'))
// console.log("Hello world".startsWith("wor"))

// template litral = creates dynamic strings
// const name1="john";
// console.log(Hello, ${name1});

// console.log(Number.isFinite(42)); // true
// console.log(Number.isFinite(Infinity)); // false

// console.log(Number.MAX_VALUE)
// console.log(Number.MIN_VALUE)
// console.log(Number.NAN)

////////////////////////////////////////////////////////////////////////

// Number and math logic Topic = main = []

// function isInteger (num){
// return Number.isInteger(num)
// }
// console.log(isInteger(4))

// how to find the factorial number
// function factorial(n){
// if (n===0) return 1;
// return n* factorial(n-1);
// }
// console.log(factorial(4))

// how to find rndom number
// function randomnumber(min, max){
//     return Math.random() * (max-min) + min
// }
// console.log(randomnumber(1,10))

// console.log((255).toString(16))    //binary,octal.hexadecimal

// function roundToDecimal(num, decimals) {
//     return Number(num.toFixed(decimals));
//   }
//   console.log(roundToDecimal(3.14159, 2)); // 3.14

// find out square root of the number
// function squareRoot(num) {
//     let guess = num / 2;
//     for (let i = 0; i < 20; i++) {
//       guess = (guess + num / guess) / 2;
//     }
//     return guess;
//   }
//   console.log(squareRoot(16));

// find sum of digits of number
// function sumdigit(num){
//     return num.toString().split('').reduce((sum, digit) => sum + Number(digit), 0);
// }
// console.log(sumdigit(13456))

// maximum number in an array
// const arr = [2,3,4,6,12,13]
// console.log(Math.max(...arr))
// console.log(Math.min(...arr))
// console.log(Math.ceil(4.3))
// console.log(Math.floor(4.9))
// console.log(Math.pow(2,3))

// how to determine function in even or not
// function even(num){
//     return num % 2 == 0
// }
// console.log(even(10))

/////////////////////////////////////////////////////////////////////////////

//  data and time topic  = main = []

// how to calculate current date and time in js
// const now = new Date();
// console.log(now)

// how do you format a date in 'dd-mm-yy'
// function formatDate (date){
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
// }
// console.log(formatDate(new Date()));

// how to clculate number between two dates

// how do you pass a string into a date object
// const date = new Date('2024-11-25T10:00:00');
// console.log(date);

/////////////////////////////////////////////////////////////

//  Array topic  = most imp topic interview point of view =  main = []
const myArr = [1, 2, 3, 5, 7, 5, 4];
// console.log(myArr[2])
// myArr.push(9)
// myArr.pop(1)
// myArr.includes(4)
// console.log(myArr.includes(2))
// console.log(myArr.indexOf(5))
// myArr.shift(20)    /////////////              remove from the first point
// myArr.unshift(12)  ///////////////            add in the first point
// console.log(myArr)

//  slice and  splice difernce in slice we can exclude the
// const myArr1= myArr.slice(1,3)
// // console.log(myArr.slice(1,3))
// console.log(myArr1)
// console.log(myArr)
// const myArr2 = myArr.splice(1,3)
// console.log(myArr2)

//   NotE :  from that point we can conclude that slice is nothing but the excluding first element o include last bt in splice we can take value from both end pints.

// const bollywood = ["Salamans" , "Sharukh", "Vijrant"]
// const Tollywood = ["vijay", "kkr", "RRRRR" , "kghf"]

// const hollywood = bollywood.concat(Tollywood)
// console.log(hollywood)

// const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]

// const real_another_array = another_array.flat(Infinity)
// console.log(real_another_array);

// chatgpt question

// how do you remove duplicates from an array
// const removeduplicate = [12,23,1,23,12,32,33,23,12,23,44]

// function removeduplicate(newArr){
//     return [...new Set (newArr)]
// }
// console.log(removeduplicate([12,23,1,23,12,32,33,23,12,23,44]))

// how do you find largest and smallest number from the Array
// const number = [12,34,1,33,42,11,21,12,65]
// console.log(Math.max(...number))
// console.log(Math.min(...number))
// console.log(Math.random(...number))
// console.log(Math.round(...number))

// if i want to check only specific value from that array how i can include or not
// const Arr = [1,2,3,221,21,12,23]
// console.log(Arr.includes(1))
// console.log(Arr.includes(43))

// if i will give compliated array how you can sort that array or flatten the nexted array
// const Arr = [12,23,[23,3,4,5,[23,45,67,[243,35,2133,22,]]]]
// console.log(Arr.flat(Infinity))

// how do you reverse an array wihout chaging an original array
// const Arr = [1,2,3,4,5]
// const resultArr = [...Arr].reverse()
// console.log(resultArr)

// const newArr = [1,2,4,3,2,1,4,5]
// const newArr2 = [...newArr].reverse()
// console.log(newArr2)

// merge two array we can do by spred operator as well as concat method
// const arr1 = [1,2,3,5,5,5]
// const arr2 = [3,4,6,7,8,9]
// const newArr = [...arr1, ...arr2]
// console.log(newArr)

// const newArr3 = arr1.concat(arr2)
// console.log(newArr3)

// how do you find the intersection of two array common part findout
// function intersect(arr1, arr2) {
//     return arr1.filter(item => arr2.includes(item));
//   }
//   console.log(intersect([1, 2, 3], [2, 3, 4])); // [2, 3]

// how to find the union of the two array
// function unionofArray (arr1, arr2){

//     return [(new Set([...arr1, ...arr2]))]
// }
// console.log(unionofArray([1,2,3,4],[1,2,3,5,6,7]))

// two arrays are equal
// function areArraysEqual(arr1, arr2) {
//     if (arr1.length !== arr2.length) return false;
//     return arr1.every((val, index) => val === arr2[index]);
//   }
//   console.log(areArraysEqual([1, 2, 3], [1, 2, 3])); // true
//   console.log(areArraysEqual([1, 2, 3], [3, 2, 1])); // false

// find missing consecutive number in an array
// function findmissing (){
//     const n = arr.length + 1;
//     const expectedSum = (n * (n + 1)) / 2;
//     const actualSum = arr.reduce((sum, num) => sum + num, 0);
//     return expectedSum - actualSum;
// }
// console.log(findmissing([1, 2, 4, 5, 6]));

// how o find on non repeating array
// function nonrepeating (arr){
//     return arr.find(num => arr.indexOf(num) == arr.lastIndexOf(num));
// }
// console.log(nonrepeating([1,2,3,3,4,5,6,5,4]))

// how to remove specific number from given array.
// function removeelemnet (arr, elem){
//     return arr.filter(item => item !== elem);
// }
// console.log(removeelemnet([1, 2, 3, 4], 3));
// remove the specific number of element

// function removeelem (){
//     return arr.filter(item => item !==elem );
// }
// console.log(removeelem([3,2,5,7], 2))

// how to create the deep copy of an array.
// const arr = [[1,2,3,4],[3,4,5,6]]
// const deepcopy = JSON.parse(JSON.stringify(arr))
// console.log(deepcopy)

//////////////////////////////////////////////////////////////////////

//  Object topic  = most imp topic interview point of view =  main = []
// const mysum = mysymbol("Key")
// console.log(mysum)

// const regularUser = {
//     email: "some@gmail.com",
//     fullname: {
//         userfullname: {
//             firstname: "hitesh",
//             lastname: "choudhary"
//         }
//     }
// }

// console.log(regularUser.fullname.userfullname.lastname);

// const obj1 = {1: "a", 2: "b"}
// const obj2 = {3: "a", 4: "b"}
// const obj4 = {5: "a", 6: "b"}

// const obj3 = {...obj1, ...obj2}
// console.log(obj3)

// const users = [
//     {
//         id: 1,
//         email: "h@gmail.com"
//     },
//     {
//         id: 1,
//         email: "h@gmail.com"
//     },
//     {
//         id: 1,
//         email: "h@gmail.com"
//     },
// ]
// console.log(users[1].email)

// how do you clone in your object in js
// const obj = { a: 1, b:{c: 2}}

// const shallowCopy = { ...obj }
// const deepcopy = JSON.parse(JSON.stringify(obj))

// console.log(shallowCopy)
// console.log(deepcopy)

// how to merge 2 object
// const obj1 = {a:1, b:2}
// const Obj2 = {c:2, d:5}

// // const obj3 = {...obj1, ...Obj2}
// const obj3 =
// console.log(obj3)

// how to check property exist or not
// const obj = {a:2, b:3, c:4, d:6}
// console.log('a' in obj)
// console.log(obj.hasOwnProperty('b'))
// console.log(obj.hasOwnProperty('e'))

// how do you iterate over an object.
// const obj = {a:1, b:3}
// for (const key in obj){
//     console.log(key, obj[key])
// }
// Object.keys(obj).forEach(key => console.log(key, obj[key]));

// how to get the key, values, enteries
// const obj = {a:1, b:3, c:5}

// console.log(Object.keys(obj))
// console.log(Object.values(obj))
// console.log(Object.entries(obj))

// how do you freeze or seal this itme value
// const obj = {a:2}
// Freeze: Prevents modifications and additions - in that we cant get modified value
// Object.freeze(obj)
// obj.a = 3
// console.log(obj.a)
// Seal: Prevents additions but allows modifications - in that we get the modified value but we cant add other value
//  const obj = {a:3}
//  Object.seal(obj)
//  obj.a = 4
//  obj.b = 5
// //  const Obj2 = {b:4}
//  console.log(obj.a)
//  console.log(obj.b)
// //  console.log(Obj2.b)

// how to create object without propotype
// const obj = Object.create(null);
// console.log(Object.getPrototypeOf(obj)); // null

// how do you check two object are equal
// function isEqual(obj1, obj2){
//     return JSON.stringify(obj1) === JSON.stringify(obj2);
// }
// console.log(isEqual({a:1,b:2},{a:1,b:2}))
// console.log(isEqual({a:2,c:4},{c:2,d:6}))

// how do you desturucture an objcet
// const obj = {name: "santosh", age: 29}
// console.log(obj.name)

// how we can dynamically access or Set Properties of an object
// const obj = {a:1}
// const propertyname = 'b'
// //Dynamically set a property
// obj[propertyname] = 2
// console.log(obj)
// // Dynamically access a property
// console.log(obj[propertyname])

// how to count the number in object
// const obj = { a: 1, b: 2, c: 3 };
// console.log(Object.keys(obj).length); // 3

///////////////////////////////////////////////////////////////////////////////

//  Function topic  = most imp topic interview point of view =  main = []
// function abc (){

// }
// abc ();
// ()  ============ parameters that can pass in the function
// abc ()  ============= this nothing but the arguments what we can display.

// what are first class function provide the example :
// JavaScript treats functions as first-class citizens, meaning functions can be assigned to variables, passed as arguments, and returned from other functions.
// const greet = () => "Hello world"
// const sayHello = greet
// console.log(sayHello ())
// simlify first class functoion is nothing but that the first class icrizens and it treated like fucions can be assigned to variables , passed as an arguments and returned o from other functions.

// differnce between the function declaration and function expression
// function greet (){
//     console.log("Hello World")
// }                 ============>>>>>>>>>>>>>>> function declarations

// const greet = function (){
//     return ("Hello")
// }                 =============>>>>>>>>>>>>>>>>  function Expressions

// what is purpose of this Keyword
// The this keyword in JavaScript refers to the context in which a function is executed. Its value depends on how the function is called
// const obj = {
//     name: 'Alice',
//     greet() {
//       return `Hello, ${this.name}`;
//     },
//   };
//   console.log(obj.greet());

// What is arrow function and what s differnce between the Arrow and normal function.
// const regularfunction = function (x){
//      return (x * 2)
// }
// const arrowfunction = (y)=>{console.log(y*2)}
// console.log(regularfunction(3))
// console.log(arrowfunction(6))
// first syntax is simple and more compress of arrow function and for normal function it is standard.
// in arrow lexical binding and for normal dynamically binding.
// in arrow does not have argument object and for normal have argument object.

// How do you create a function that accepts a variable number of arguments
// function sum(...args) {
//     return args.reduce((total, num) => total + num, 0);
//   }

//   console.log(sum(1, 2, 3));

// what is callback function =  function inside and another funcion takes as an argument.
// function call (abc){
//     const a= "Hello"
//     console.log(abc)
//     console.log(a)
// }
// console.log(call())

// how do you implement a function with a default parameter:
// function greet(name= 'greet') {
//     return 'Hello, $(name)'
// }
// console.log(greet())

// how do clousres work in js = function with its lexical comonent is known as clousres , lexical componen means the function inside ndoher function a an argument passing is known as lexical
// function coutervalue (){
//     let count = 10
//     sample1 =  count +1
//     return function () {
//         count ++
//        return count
//     }
// }

// differce between call , apply and bind in javascript.
// call = invoke the function immediately, Aruments passed immediately, Syntax: function.call(thisArg, arg1, arg2, ...)
// apply = invoke the function immeditaely, Arguments passed as a array, Syntax: function.apply(thisArg, [argsArray])
// bind = Returns a new function with this bound to the specified value. The function is not invoked immediately. Arguments: Passed individually, Syntax: function.bind(thisArg, arg1, arg2, ...)

// const obj = {num: 2}
// function multiply(factor){
//  return this.num * factor
// }
// console.log(multiply.call(obj,3))
// console.log(multiply.apply(obj,[4]))
// const boundMultiply = multiply.bind(obj);
// console.log(boundMultiply(5))

// how do you implement curring in javascript = currying is nothing but the funtion wih muliple arguments is ransfored as a series of funtion
// function add(a) {
//     return function (b) {
//       return a + b;
//     };
//   }

// how do you memoize a function = optimizing a performance or caching the result if again and again same arguments cached result with return result as a recalculatig it.

// What is differnce between thesynchronomous and async function.
// synchronous: blocking : Tasks are executed one at a time in the order they appear. Each task blocks the next one until it completes.
// Async: not blocking : Tasks can be started and paused, allowing other tasks to run without waiting for the current one to complete
// Synchronous
// function syncFunction() {
//     console.log('Synchronous function');
//   }

//   // Asynchronous
//   async function asyncFunction() {
//     const result = await new Promise((resolve) =>
//       setTimeout(() => resolve('Asynchronous function'), 1000)
//     );
//     console.log(result);
//   }
//   syncFunction();
//   asyncFunction();

//  how do you create self invoing function in js
// (function () {
//     console.log('IIFE executed!');
//   })();

// how do you hadle error inside and function
// by using try and catch method we can handle the error inside the function.

// function safeDivision(a, b) {
//     try {
//       if (b === 0) throw new Error('Division by zero');
//       return a / b;
//     } catch (error) {
//       return error.message;
//     }
//   }

// How do you define and use an async function
// async function fetchData() {
//     const data = await fetch('https://jsonplaceholder.typicode.com/posts');
//     const result = await data.json();
//     console.log(result);
//   }

//   fetchData();

///////////////////////////////////////////////////////////////////////////////////

//  Scope topic  = most imp topic interview point of view =  main = []

// type of scope in javascript
// global, function , block

// Differnce between the var , let and const

// differnce between local and global scope.

// what happens when we can decalre without the var,let and const
// function test() {
//     a = 10; // Declares a global variable
//   }

//   test();
//   console.log(a); // 10
// Declaring variables without var, let, or const creates an implicit global variable (not recommended). Use strict mode ('use strict';) to prevent this.

// example of variable shaddowing =
// let x = 10
// function shaddow (){
//     let x = 20
//     console.log(x)
// }
// console.log(shaddow())
// console.log(x)

// scope chaining work : Explanation: JavaScript searches for variables from the inner scope to the outer scope (scope chain).

// how does block scope work
// {
//     let blockScoped = 'I am block-scoped';
//     console.log(blockScoped); // 'I am block-scoped'
//   }

//  variable declared both locally and globally
// let x = 10
// function text (){
//     let x = 20
//     console.log(x)
// }
// console.log(x)

// how does function declaration and function expression works simultaneously

//  how does leical scope work : Explanation: Lexical scope means a function's scope is determined by its position in the code, not by the runtime call stack.

// what is scope of function declared inside its anoher function : Explanation: The inner function can access variables in its parent function's scope.

// How do handle arrow function in scope =
// const obj = {
//     name: 'Alice',
//     greet: () => {
//       console.log(this.name); // undefined (arrow functions do not bind their own `this`)
//     },
//   };

//   obj.greet();

/////////////////////////////////////////////////////////////////////////////////////////

//  This And Arrow Function in JS  topic  = most imp topic interview point of view =  main = []

// This is for used for the current context refer and print that value those in block
// browser global object is = Window othes are like = node,django

// What is the value of this in JavaScript?
// Explanation: The value of this depends on where and how a function is called.
// In global scope: this refers to the global object (window in browsers, global in Node.js).
// In a method: this refers to the object that owns the method.
// In a function: this refers to the global object in non-strict mode and undefined in strict mode.
// In an arrow function: this is lexically inherited from the enclosing context.

// How can you determine the value of this in a function?
// Answer: Follow these rules:
// Global scope: this is the global object (window/global) unless in strict mode, where it is undefined.
// Inside methods: this refers to the object the method is called on.
// Inside arrow functions: this is inherited from the surrounding scope.
// Explicitly set: Use call, apply, or bind.

///////////////////////////////////////////////////////////////////////////////

//  Loops in JS  topic  = most imp topic interview point of view =  main = []

// if you want brak some points and after that you want continue to that so need continue.
//  Differnt Types of loops in javascript : 
// for loop
// while loop
// do...while loop
// for...in loop
// for...of loop

// let index = 0
// while (index <= 10) {
//     console.log(`Value of index is ${index}`);
//     index = index + 2
// }

// let score = 11
// do {
//     console.log(`Score is ${score}`);
//     score++
// } while (score <= 10);

// Chapter 1 : For Loop :
// for loop syntax 

// const Array = ["Santosh", "Ramesh","Raju"]
// for ( i<Array.length, i++){
//     if (i == "Santosh"){
//      console.log("print the santosh")
//     }
// }

// for (let i=0; i <= 10; i++){
//     console.log("print the all values")
//     for (let j= 1; j <=11; j++){
//         console.log("print the inner loop")
//     }
// }

// chapter 2 : While loop and Do While loop
 
// let index= 0
// while (index<10){
//     console.log(`print the values of while loop ${index}`)
//     index = index + 2
// }

// Do While loop : After do works and after that while wprks.
// use of that if you want print first and ater that display the value then that used 

// let index = 0
// do {
//  console.log(`print the values of ${index}`)
//  index ++
// } while(index < 10)

// Chapter 3 : Higher Order Array Loop
// for off loop / for in loop / for each loop is there

// for off loop if you have array
// const num = [1,2,3,4,5,6]
// for (const number of num){
//     console.log(`print the number of ${number}`)
// }

// For in loop if you have he object

// For each loop 










///////////////////////////////////////////////////

//  Control flow  in JS  topic  = most imp topic interview point of view =  main = []

// what are control flow statements
// control flow means determines the how the order can be executed.
// conditionl statements: if, else if, else, switch
// loops: for loop, do while loop, while loop
// branching statements: switch break, continue, return

// this is Switch case scenario
// const month = "jan";
// switch (month) {
//   case "jan":
//     console.log("print the jan");
//     break;
//   case "feb":
//     console.log("print the feb");
//     break;
//   case "march":
//     console.log("print the mrch");
//     break;
//   case "april":
//     console.log("print the april");
//     break;
//   default:
//     console.log("nothing last option");
//     break;
// }

//  if else if condition 
// const a = 1
// if (a=1){
// console.log("jan month will disply")
// }
// else{
//     console.log("month will not diaplay")
// }

// what is differce between if else condition and switch condition
// if else is used for the small number of conditions or complex XPathExpression
// switch we can use when multiple discrie values in single variable

// write a program is num posiive , negative , equal
// const num = 0
// if (num<0){
//     console.log("number is negative")
// } else if (num>0){
// console.log("positive number")
// }else{
//     console.log("equal to zero")
// }

// you cant use break then it directly print all values below the success answer gets.
// write a program Ternary operator even or not 

// const num = 4
// const result = num % 2 === 0 ? "even" : "odd"
// console.log(result)

// what happens when you can use break in loop
// it will brak the loop /  The break statement immediately exits the loop.

// what is the use of continue works like
// The continue statement skips the current iteration and moves to the next one.

// what is the defult case works
// default is working like that if none of the case is not execute then it will goes to he default block and print.apply

// how does try and catch is executed in control flow.
// When an error occurs inside a try block, the catch block executes, bypassing the remaining code in try

// how do while works 
// A do...while loop executes the code block at least once before checking the condition.

//////////////////////////////////////////////////////////////