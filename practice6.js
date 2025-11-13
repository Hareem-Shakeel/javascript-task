// Given an array of numbers, write a function that returns a new array where each number is squared asynchronously (simulate async with setTimeout)

async function square() {
     let arra=[2,3,4,5,6,7,8,9,10];
     let square_arr=[];
     for(let num of arra){
       await new Promise((resolve) => {
        setTimeout(() => {
            let squ=num*num;
  square_arr.push(squ);
     console.log(square_arr);
     resolve();
        }, 2000);
       }); 
     }
  return square_arr;
}
square();