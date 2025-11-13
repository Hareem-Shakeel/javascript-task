// Write a function that takes an object and returns a new object with all keys converted to uppercase.
function objfun(){
const student={
name:"Hareem",
subject:"Software Engineering",
age:"21 Years",
department:"Computer Science",
 }
 let newprofile={
    // Empty Object
 }
 for(let key in student){
    newprofile[key.toLocaleUpperCase()]=student[key];
 }
 return newprofile;
}
console.log(objfun());
