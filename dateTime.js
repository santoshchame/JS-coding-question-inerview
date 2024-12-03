// this is date and time 
let myDate =  new Date()
console.log(myDate.toString())
console.log(myDate.toDateString())
console.log(myDate.toJSON())
console.log(typeof myDate)

let mycreateDate = new Date(2024, 2, 10, 5, 4)
console.log(mycreateDate.toLocaleString())
console.log(mycreateDate.getTime())
console.log(mycreateDate.getMonth())

let mytimeStamp = Date.now
console.log(mytimeStamp())


