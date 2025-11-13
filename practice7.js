// Create a function that takes an array of objects and returns a new array of names where each object has { name, age }.
function myfunction(){
  let old_array=[{ name:"abc",age:"22"} ,{ name:"xyz",age:"30"},{ name:"pqr", age:"21" }];
     let array=[]; 
    for (const element of old_array) {
       array.push(element.name);     
    }
return array ;
}
myfunction();