// object chapter 1 :

//  object crates 
//  object literls
const mysym = Symbol("key1")

const JSuser = {
    name: "Santosh",
    age: 23,
    class: "dirst",
    hobby: "cricket",
    "Surname": "Chame",
    [mysym] : "key1"
   // mysym: "key1"
}
console.log(JSuser["surname"])

// how to access the object from the jsuser like
// console.log(JSuser.age)    - this is first we can use that but when we have the any already in string format like surnme we cant access by using the dot format.
// console.log(JSuser["surname"]) - this is can be used as the for the surname 
// how to access the mysym in the objcet. 

// JSuser.gretting = function() {
//     console.log("my name is grettng" )
// }
// console.log(JSuser.gretting())

// JSuser.gretting = function() {
//     console.log("my name is grettng" , $(this.age) )
// }
// console.log(JSuser.gretting())


// object chapter 2 :

const tinderuser = new Object()
console.log(tinderuser)

const tinderuser1 = {}
console.log(tinderuser1)


// object destructure and json api intro chapter 3 : 
// json is working like object 
// {
//     "name":"santosh",
//     "age":23

// }
// 