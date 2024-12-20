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
















