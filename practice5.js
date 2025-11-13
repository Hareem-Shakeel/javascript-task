// Write a function to find the longest word in a given sentence.
function long_word(){
let str="The sun rose gently over the horizon , painting the sky in shades of gold and pink."
let arr=str.split(" ");
let longest_word=" ";

for(const element of arr){
    let word=element;
if(word.length > longest_word.length)
{
    longest_word=word;
}
}
return longest_word;
}
console.log(long_word());