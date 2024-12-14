// var , let , const  chapter 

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

// Data types topic question start










