

// Write a function to merge two arrays and remove duplicates.
function merge_array(){
let array1=[3,7,6,5,8,2];
let array2=[3,4,2,5,9,12,45];
let newarr=array1.concat(array2);


let numbers=newarr.filter((value,index )=>{
return newarr.indexOf(value)===index;
});
return newarr;
}
console.log(merge_array());
