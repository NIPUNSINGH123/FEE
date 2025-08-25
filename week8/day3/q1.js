const mySym=Symbol("key")
const user ={
    [mySym]:"key",
    name:"Aman",
    "last name": "kumar",
    age:24,
    isloggedin: true,
}
user.newfield="new"
console.log(user)


//code2
// const mySym=Symbol("key")
// const user ={
//     [mySym]:"key",
//     obj:"Laptop",
//     brand:"Dell",
//     isavailable:true,
// }
// user.newfield="new"
// console.log(user)