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

// console.log(1 + "2" + 3);  // 123
// console.log(1 + 2 + "3");  // 33
// console.log("1" + 2 + 3);   // 123
// console.log("1" + 2 - 3)   // 9 
// console.log(4 - '2' - 3)   // -1

//////////////////////////////////////////////////////////////////////////////////////////

// String topics  = main = []















