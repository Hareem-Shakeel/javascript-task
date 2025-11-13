// Create a function that returns a new array with numbers sorted in ascending order but without using sort().
function sorting(){
let array1=[6,3,8,90,2,12,56];
for(let i=0;i<=array1.length-1; i++){
    for(let j=0; j<array1.length-i-1 ;j++ ){
        if(array1[j]>array1[j+1]){
    let temp=array1[j];
    array1[j]=array1[j+1];
    array1[j+1]=temp;
        }
    }
}
return array1;
}
console.log(sorting());