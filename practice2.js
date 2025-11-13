// Write a function to count how many times each word appears in a string and return an object.
function count(){
    let nocount;
    let str="Write a function to count how many times each word appears in a string and return an object";
    let array=str.split(" ");
    let word_count={
// Empty Object:
    }
   for (const element of array) {
    if(word_count[element]){
word_count[element]++;
    }
    else{
        word_count[element]=1;
    }
    
   }
    return word_count;
}
console.log(count());