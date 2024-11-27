// there is two types Stack memory and Heap memory 
// -  in that Stack memory we can take primitaive data types like Boolean,number,int,strings,BigInt like that
// -  in that Heap memory we can take non-primitative data types like Array,object,RegExp,function,Date like that
// - in that user defined Stack memory we can any changes that will directly reflect it will create new space in that. and print the updated previous and actual value also .toExponential-
// - in that Heap memory they can take there one space in that will directly reflect it will create new space in that. and print updated value only.

let String1 = "Santosh"
let Sring2 = 54

let String3 = String1 + Sring2
console.log(String3)
// but in new format or new coding standard we ca write code in the back ticks
// console.log('this is back ticks will happen like ${String1} and also this is ${String2}')

// if i want to print any string in that which character in which how many times prints or seril number print then-
const eventName = new String ('Santosh')
console.log(eventName[0])
console.log(eventName.__proto__)
// if i want to check count of characters in 
console.log(eventName.length)
console.log(eventName.toUpperCase())
console.log(eventName.toLowerCase())
console.log(eventName.charAt(2))
console.log(eventName.indexOf('o'))

const newString1 = eventName.substring(0,4)
console.log(newString1)

const newString2 = eventName.slice(3,6)
console.log(newString2)

const newString3 = "  chame   "
console.log(newString3)
console.log(newString3.trim())

// there is various types of string is there replace / includes / Split 





